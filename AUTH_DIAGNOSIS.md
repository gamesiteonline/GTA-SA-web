# Authentication diagnosis

The live site contains the Firebase Auth panel and public web configuration. The sign-in and sign-up actions currently depend on provider methods being enabled in Firebase Authentication. A direct browser visit to the Firebase Authentication providers URL did not render a usable provider settings page in this session, so provider status must be checked or enabled from the Firebase Console for project `gamesiteonline-tz`.

The frontend provider list is present, but email/password, anonymous, phone, and social providers can still return `auth/operation-not-allowed` or provider-specific configuration errors until enabled in the Firebase Console.
