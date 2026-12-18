# Get credentials for Opinie

Fill in `.env` at the repository root. It is ignored by Git. Keep client secrets, refresh tokens, and Page tokens out of chat, screenshots, and Git. Google and Facebook can be set up and tested independently.

## Google Business Profile

### 1. Get API access for your Cloud project

1. Sign in with a Google account that owns or manages the nulo.cake Business Profile. In [Google Cloud Console](https://console.cloud.google.com/), select or create the project you will use for this script.
2. If the project does not already have Business Profile API access, find its **Project number** on the dashboard and follow Google's [request access instructions](https://developers.google.com/my-business/content/prereqs). Choose **Application for Basic API Access**. Google requires a website for the business and a verified profile that has been active for at least 60 days.
3. After approval, open **APIs & Services > Library** and [enable](https://developers.google.com/my-business/content/basic-setup) **Google My Business API** for fetching reviews. Also enable **My Business Account Management API** and **My Business Business Information API** if you need to look up the IDs in step 4. If the Google My Business API is not visible, check the selected project and its approval before creating credentials.

### 2. Create an OAuth client

1. In the same project, open **Google Auth Platform > Branding**. [Configure the consent screen](https://developers.google.com/workspace/guides/configure-oauth-consent) if prompted. If you use an **External** app in **Testing**, add the profile owner or manager's Google account under **Audience > Test users**.
2. Under **Data Access**, add the [Business Profile OAuth scope](https://developers.google.com/my-business/content/implement-oauth): `https://www.googleapis.com/auth/business.manage`. If it is not in the picker, add it manually.
3. Open [**Google Auth Platform > Clients**](https://console.cloud.google.com/auth/clients) and choose **Create client > Web application**. Under **Authorized redirect URIs**, add `https://developers.google.com/oauthplayground` exactly as written, without a trailing slash. Create the client.
4. Copy **Client ID** to `GOOGLE_OAUTH_CLIENT_ID` and **Client secret** to `GOOGLE_OAUTH_CLIENT_SECRET`. Save the secret locally when Google shows it.

### 3. Issue a refresh token

1. Open Google's [OAuth 2.0 Playground](https://developers.google.com/oauthplayground/). Click the gear icon and select **Use your own OAuth credentials**. Enter the client ID and secret from step 2, use the **Server-side** flow, and select **Offline** access. If the refresh token is missing after consent, try again with **Force prompt > Consent Screen**.
2. Under **Step 1**, enter `https://www.googleapis.com/auth/business.manage` in the custom scope box, click **Authorize APIs**, and consent using the account that manages the profile.
3. Under **Step 2**, click **Exchange authorization code for tokens**. Copy **Refresh token** to `GOOGLE_OAUTH_REFRESH_TOKEN`. Do not substitute the short-lived access token or the authorization code. An external app in Testing gets a [refresh token that expires after seven days](https://developers.google.com/identity/protocols/oauth2#expiration); repeat this step when it expires.

### 4. Find the account and location IDs

In **Step 3** of the same Playground session, use method **GET**, paste each request URI, and click **Send the request**. The Playground attaches your access token.

1. [List accounts](https://developers.google.com/my-business/content/manage-locations):
   ```text
   https://mybusinessaccountmanagement.googleapis.com/v1/accounts
   ```
   Find the account that manages nulo.cake. If the response has `"name": "accounts/123456789"`, set `GOOGLE_BUSINESS_ACCOUNT_ID` to `123456789`.
2. [List that account's locations](https://developers.google.com/my-business/reference/businessinformation/rest/v1/accounts.locations/list), replacing `ACCOUNT_ID` with the digits you found:
   ```text
   https://mybusinessbusinessinformation.googleapis.com/v1/accounts/ACCOUNT_ID/locations?readMask=name,title
   ```
   Match the `title` to nulo.cake. If the response has `"name": "locations/987654321"`, set `GOOGLE_BUSINESS_LOCATION_ID` to `987654321`. If this account does not contain the location, check the other accounts you manage. These are numeric Business Profile IDs, not the Cloud project number or a Google Maps Place ID.

## Facebook Page

### 1. Set up a Meta app for the Page

1. Sign in to [Meta for Developers > My Apps](https://developers.facebook.com/apps/) with an account that can perform `CREATE_CONTENT`, `MANAGE`, or `MODERATE` on the nulo.cake Page. Use an app you administer or create one with the **Manage everything on your Page** use case.
2. In the App Dashboard, [customize the Pages use case](https://developers.facebook.com/documentation/development/create-an-app/pages-use-case) and add `pages_read_user_content`. Keep its dependency, `pages_show_list`. Try the initial check as a user who has both an app role and access to the Page; the [Graph API Explorer guide](https://developers.facebook.com/docs/graph-api/guides/explorer/) explains how permission approval differs between development and live apps.

### 2. Find the Page ID and obtain its token

1. Open [Graph API Explorer](https://developers.facebook.com/tools/explorer/) and select your app under **Meta App**. Choose a current Graph API version in the request bar and copy it, including the `v` prefix, to `FACEBOOK_GRAPH_API_VERSION`.
2. Generate a **User Access Token** with `pages_show_list` and `pages_read_user_content`. In the authorization dialog, grant access to the nulo.cake Page.
3. With that User token selected, submit this [read request](https://developers.facebook.com/documentation/facebook-login/guides/access-tokens#pagetokens):
   ```text
   GET /me/accounts?fields=id,name,access_token,tasks
   ```
4. In `data`, find the object whose `name` is the nulo.cake Page. Copy its numeric `id` to `FACEBOOK_PAGE_ID` and its `access_token` to `FACEBOOK_PAGE_ACCESS_TOKEN`. Use the token **from that Page object**, not the User token that you used for the lookup. If the Page is missing, check that it was selected during consent and that your Facebook account has a qualifying Page task.

### 3. Check that Meta still returns recommendations

In Graph API Explorer, switch to the Page token, replace `PAGE_ID`, and submit:

```text
GET /PAGE_ID/ratings?fields=review_text,recommendation_type,rating&limit=5
```

Check for text from a known recommendation. Meta [documents the ratings endpoint](https://developers.facebook.com/docs/graph-api/reference/page/ratings/), but also [documents deprecation](https://developers.facebook.com/docs/graph-api/reference/recommendation/). Error `12` indicates deprecation, not an empty Page. If a previously working token expires, generate a fresh Page token and replace the old one in `.env`.

## Verify locally

From the repository root, run the command for the provider you set up:

```sh
npm run opinions:fetch -- google
npm run opinions:fetch -- facebook
```

These commands report counts without writing reviews or printing credentials. When ready, run `/refresh-opinions`. For the separate validation and generation steps, see [Manual Opinie refresh](opinions-workflow.md).
