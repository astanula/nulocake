import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import textwrap
import unittest


ROOT = Path(__file__).resolve().parents[1]
BASH = shutil.which("bash")
LFTP = shutil.which("lftp")


@unittest.skipUnless(os.name == "posix" and BASH and LFTP, "Requires POSIX Bash and lftp")
class HostidoDeployTest(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory(prefix="hostido-deploy-")
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        self.workspace = self.root / "workspace"
        self.remote = self.root / "remote"
        self.bin = self.root / "bin"
        self.workspace.mkdir()
        self.remote.mkdir()
        self.bin.mkdir()
        self.calls = self.root / "calls.log"
        self.script = ROOT / ".github/scripts/deploy-hostido.sh"

        self.write(self.workspace, "dist/index.html", "new index")
        self.write(self.workspace, "dist/.htaccess", "new rules")
        self.write(self.workspace, "dist/deploy-version.txt", "new-version\n")
        self.write(self.workspace, "dist/_astro/current.js", "new asset")
        self.write(self.remote, "index.html", "old index")
        self.write(self.remote, ".htaccess", "old rules")
        self.write(self.remote, "deploy-version.txt", "old-version\n")
        self.write(self.remote, ".hostido-deploy-target", "nulocake.pl\n")
        self.write(self.remote, ".well-known/acme-challenge/token", "keep token")
        self.write(self.remote, ".well-known/security.txt", "keep security policy")
        self.write(self.remote, "removed/index.html", "obsolete page")
        self.write(self.remote, "_astro/old.js", "obsolete asset")
        self.write(self.remote, "manual.txt", "not in the build")

        wrapper = self.bin / "lftp"
        wrapper.write_text(
            textwrap.dedent(
                """\
                #!/usr/bin/env python3
                import os
                from pathlib import Path
                import subprocess
                import sys

                commands = sys.stdin.read()
                if sys.argv[-1] != "ftp://deploy.invalid":
                    sys.exit("Refusing a non-fixture host")
                if commands.splitlines().count("cd /") != 1:
                    sys.exit("Expected exactly one root selection")
                if any(line.startswith("cd ") and line != "cd /" for line in commands.splitlines()):
                    sys.exit("Unexpected directory selection")
                remote = Path(os.environ["FIXTURE_REMOTE"]).resolve()
                if remote.parent != Path(os.environ["FIXTURE_ROOT"]).resolve():
                    sys.exit("Refusing a non-fixture directory")
                with open(os.environ["FIXTURE_CALLS"], "a", encoding="utf-8") as log:
                    log.write(commands + "\\n")
                if os.environ.get("FAIL_UPLOAD") == "1" and "mirror --reverse --parallel=2" in commands:
                    sys.exit(1)
                commands = commands.replace("cd /\\n", 'cd "' + str(remote) + '"\\n')
                result = subprocess.run(
                    [os.environ["REAL_LFTP"], "--norc", remote.as_uri()],
                    input=commands,
                    text=True,
                    timeout=20,
                )
                sys.exit(result.returncode)
                """
            ),
            encoding="utf-8",
        )
        wrapper.chmod(0o700)
        self.env = {
            **os.environ,
            "PATH": str(self.bin) + os.pathsep + os.environ["PATH"],
            "HOSTIDO_FTPS_HOST": "deploy.invalid",
            "HOSTIDO_FTPS_PORT": "21",
            "HOSTIDO_FTPS_USERNAME": "fixture-user",
            "LFTP_PASSWORD": "fixture-password",
            "REAL_LFTP": LFTP,
            "FIXTURE_ROOT": str(self.root),
            "FIXTURE_REMOTE": str(self.remote),
            "FIXTURE_CALLS": str(self.calls),
            "FAIL_UPLOAD": "0",
        }
        self.env.pop("DELETE_OBSOLETE", None)

    @staticmethod
    def write(root, relative, content):
        path = root / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(content, encoding="utf-8")

    def run_deploy(self, mode=None):
        env = self.env.copy()
        if mode is not None:
            env["DELETE_OBSOLETE"] = mode
        return subprocess.run(
            [BASH, "--noprofile", "--norc", str(self.script)],
            cwd=self.workspace,
            env=env,
            text=True,
            capture_output=True,
            timeout=60,
        )

    def assert_published(self):
        self.assertEqual((self.remote / "index.html").read_text(), "new index")
        self.assertEqual((self.remote / ".htaccess").read_text(), "new rules")
        self.assertEqual((self.remote / "_astro/current.js").read_text(), "new asset")
        self.assertEqual((self.remote / "deploy-version.txt").read_text(), "new-version\n")
        self.assertEqual((self.remote / ".hostido-deploy-target").read_text(), "nulocake.pl\n")
        self.assertEqual(
            (self.remote / ".well-known/acme-challenge/token").read_text(), "keep token"
        )
        self.assertEqual(
            (self.remote / ".well-known/security.txt").read_text(), "keep security policy"
        )

    def test_default_keeps_obsolete_files(self):
        result = self.run_deploy()
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assert_published()
        self.assertTrue((self.remote / "removed/index.html").is_file())
        self.assertTrue((self.remote / "_astro/old.js").is_file())
        self.assertTrue((self.remote / "manual.txt").is_file())
        self.assertNotIn("--delete", self.calls.read_text())

    def test_enabled_cleanup_removes_all_unprotected_extras_after_upload(self):
        result = self.run_deploy("true")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assert_published()
        self.assertFalse((self.remote / "removed").exists())
        self.assertFalse((self.remote / "_astro/old.js").exists())
        self.assertFalse((self.remote / "manual.txt").exists())
        calls = self.calls.read_text()
        self.assertLess(calls.index("put dist/.htaccess"), calls.index("--delete"))
        self.assertLess(calls.index("--dry-run"), calls.rindex("--delete"))
        self.assertLess(calls.rindex("--delete"), calls.index("put dist/deploy-version.txt"))

    def test_wrong_marker_stops_before_upload_or_cleanup(self):
        self.write(self.remote, ".hostido-deploy-target", "wrong-site\n")
        result = self.run_deploy("true")
        self.assertNotEqual(result.returncode, 0)
        self.assertNotIn("mirror ", self.calls.read_text())
        self.assertEqual((self.remote / "index.html").read_text(), "old index")
        self.assertTrue((self.remote / "manual.txt").is_file())

    def test_failed_upload_does_not_cleanup_or_mark_success(self):
        self.env["FAIL_UPLOAD"] = "1"
        result = self.run_deploy("true")
        self.assertNotEqual(result.returncode, 0)
        self.assertTrue((self.remote / "manual.txt").is_file())
        self.assertEqual((self.remote / "deploy-version.txt").read_text(), "old-version\n")
        self.assertNotIn("--delete", self.calls.read_text())

    def test_invalid_mode_stops_before_connecting(self):
        result = self.run_deploy("yes")
        self.assertNotEqual(result.returncode, 0)
        self.assertFalse(self.calls.exists())

    def test_build_cannot_overwrite_protected_paths(self):
        for relative in (".hostido-deploy-target", ".well-known/security.txt"):
            with self.subTest(relative=relative):
                self.write(self.workspace, "dist/" + relative, "unexpected")
                result = self.run_deploy("true")
                self.assertNotEqual(result.returncode, 0)
                self.assertFalse(self.calls.exists())
                (self.workspace / "dist" / relative).unlink()


if __name__ == "__main__":
    unittest.main()
