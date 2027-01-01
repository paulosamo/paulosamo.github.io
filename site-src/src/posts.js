export const posts = [
  {
    slug: 'django-production-security-checklist',
    title: 'My Django production security checklist before every deploy',
    description:
      'The Django settings, checks and habits I go through before a project goes live: DEBUG, SECRET_KEY, ALLOWED_HOSTS, HTTPS, cookies, HSTS, the admin, dependencies and M-Pesa callbacks.',
    date: '2027-01-01',
    pubDate: 'Fri, 01 Jan 2027 09:00:00 +0300',
    tags: ['Django', 'Python', 'Security', 'Webdev'],
    body: [
      {
        type: 'p',
        text: "Django is one of my main tools for web work. I've used it for projects like the Mwangaza Academy school portal and for client work such as a travel booking platform that takes M-Pesa payments. Django gives you a lot of security for free: CSRF protection, an ORM that parameterises queries, template auto-escaping and a solid password hasher. But a lot of that protection depends on how you configure the project when it goes live.",
      },
      {
        type: 'p',
        text: "The settings that make local development comfortable are often the same ones that make production unsafe. So before a Django project leaves my laptop, I run through this checklist. None of it is exotic, and that's the point: most real problems come from skipping the basics.",
      },
      {
        type: 'h2',
        text: '1. Let Django check itself first',
      },
      {
        type: 'p',
        text: 'Django ships with a deployment check. Run it against your production settings:',
      },
      {
        type: 'pre',
        text: 'python manage.py check --deploy',
      },
      {
        type: 'p',
        text: "It warns about things like `DEBUG` being on, a weak or missing `SECRET_KEY`, cookies that aren't marked secure and missing HSTS. It doesn't know everything about your setup, but it catches the common mistakes in seconds. I treat every warning as something to fix or to consciously accept with a reason.",
      },
      {
        type: 'h2',
        text: '2. DEBUG must be off',
      },
      {
        type: 'p',
        text: "With `DEBUG = True`, an error page shows your settings, file paths, installed apps and parts of your source code to whoever triggered the error. That's a gift to an attacker. In production it must be `False`.",
      },
      {
        type: 'p',
        text: 'I read it from the environment so that production is off by default:',
      },
      {
        type: 'pre',
        text: 'import os\n\nDEBUG = os.environ.get("DJANGO_DEBUG", "False") == "True"',
      },
      {
        type: 'p',
        text: 'If the variable is missing, the app runs with debug off. Failing safe matters more than convenience.',
      },
      {
        type: 'h2',
        text: '3. Keep SECRET_KEY out of the code',
      },
      {
        type: 'p',
        text: "`SECRET_KEY` signs sessions, password reset tokens and other signed data. If it leaks, someone can forge those. I've written before about cleaning up secrets I had committed to my own repos, and the Django key was one of them. Now it always comes from the environment:",
      },
      {
        type: 'pre',
        text: 'SECRET_KEY = os.environ["DJANGO_SECRET_KEY"]',
      },
      {
        type: 'p',
        text: "Using `os.environ[...]` instead of `.get()` with a fallback means the app refuses to start without a real key, instead of quietly running with a placeholder. A `.env.example` file lists the variable names without values, and the real `.env` stays in `.gitignore`. If a key was ever committed, generate a new one; deleting the line doesn't remove it from Git history.",
      },
      {
        type: 'h2',
        text: '4. Set ALLOWED_HOSTS and CSRF_TRUSTED_ORIGINS',
      },
      {
        type: 'p',
        text: 'When `DEBUG` is off, Django only serves requests whose `Host` header matches `ALLOWED_HOSTS`. This protects against Host header attacks, such as poisoned password reset links. List your real domains, not `"*"`:',
      },
      {
        type: 'pre',
        text: 'ALLOWED_HOSTS = os.environ.get("DJANGO_ALLOWED_HOSTS", "").split(",")\nCSRF_TRUSTED_ORIGINS = os.environ.get("DJANGO_CSRF_TRUSTED_ORIGINS", "").split(",")',
      },
      {
        type: 'p',
        text: 'Since Django 4.0, entries in `CSRF_TRUSTED_ORIGINS` must include the scheme, for example `https://example.com`. Forgetting that is a common reason forms suddenly fail with CSRF errors after an upgrade.',
      },
      {
        type: 'h2',
        text: '5. Force HTTPS and secure cookies',
      },
      {
        type: 'p',
        text: 'Login sessions and payment details should never travel over plain HTTP. These settings push everything onto HTTPS:',
      },
      {
        type: 'pre',
        text: 'SECURE_SSL_REDIRECT = True\nSESSION_COOKIE_SECURE = True\nCSRF_COOKIE_SECURE = True',
      },
      {
        type: 'p',
        text: 'If your app sits behind a proxy or platform that terminates TLS, Django may think every request is HTTP and redirect forever. In that case you tell Django which header the proxy sets:',
      },
      {
        type: 'pre',
        text: 'SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")',
      },
      {
        type: 'p',
        text: 'Only do this if your proxy really sets that header and strips it from incoming requests. Otherwise a client could fake it.',
      },
      {
        type: 'h2',
        text: '6. Turn on HSTS, carefully',
      },
      {
        type: 'p',
        text: "HTTP Strict Transport Security tells browsers to only use HTTPS for your domain, even if someone types `http://`. I start with a short value, confirm the whole site works on HTTPS, then increase it:",
      },
      {
        type: 'pre',
        text: "SECURE_HSTS_SECONDS = 3600  # raise to 31536000 once everything works\nSECURE_HSTS_INCLUDE_SUBDOMAINS = True\nSECURE_HSTS_PRELOAD = False  # only after you're sure about every subdomain",
      },
      {
        type: 'p',
        text: "HSTS is hard to undo, because browsers remember it. That's why I don't jump straight to a year or to preload.",
      },
      {
        type: 'h2',
        text: '7. Keep the other security headers on',
      },
      {
        type: 'p',
        text: 'Recent Django versions already ship sensible defaults: `X_FRAME_OPTIONS = "DENY"` against clickjacking, `SECURE_CONTENT_TYPE_NOSNIFF = True` and `SECURE_REFERRER_POLICY = "same-origin"`. These only work if `SecurityMiddleware` and `XFrameOptionsMiddleware` are in `MIDDLEWARE`. I check that nobody removed them while debugging.',
      },
      {
        type: 'h2',
        text: '8. Protect the admin',
      },
      {
        type: 'p',
        text: 'The Django admin is powerful, which makes it a target. My habits:',
      },
      {
        type: 'ul',
        items: [
          'Move it off the default path, for example `path("manage-portal/", admin.site.urls)`. This doesn\'t replace real security, but it cuts down automated noise.',
          "Give staff accounts strong, unique passwords and only the permissions they need. A teacher on a school portal doesn't need superuser access.",
          'Consider rate limiting login attempts, with a package such as `django-axes` or at the proxy.',
        ],
      },
      {
        type: 'h2',
        text: "9. Don't undo Django's built-in protections",
      },
      {
        type: 'p',
        text: 'Most injection and XSS bugs I see in Django code come from stepping around the framework:',
      },
      {
        type: 'ul',
        items: [
          'Use the ORM. If you need raw SQL, pass parameters instead of building the query with f-strings: `Model.objects.raw("SELECT ... WHERE id = %s", [user_id])`.',
          'Be careful with `|safe` and `mark_safe`. Anything a user typed should stay escaped.',
          "Don't add `@csrf_exempt` to silence an error. Fix the form or the request instead.",
          'Validate uploads: limit size and file type, and never serve user uploads from a path where they could run as code.',
        ],
      },
      {
        type: 'h2',
        text: '10. Treat payment callbacks as untrusted',
      },
      {
        type: 'p',
        text: "On projects that take M-Pesa payments through Safaricom's Daraja API, the callback URL is a public endpoint. Anyone who finds it can send a request that looks like a payment confirmation. So I treat callback data as a claim, not a fact:",
      },
      {
        type: 'ul',
        items: [
          'Match the callback to a payment request you actually started, using the IDs from your original request.',
          'Check that the amount and account reference match what you expected.',
          'Before releasing a booking or anything of value, confirm the payment through Daraja itself, for example with a transaction status query.',
          "Make the handler idempotent, so the same callback arriving twice doesn't confirm an order twice.",
          'Log what arrives, but never log full credentials or tokens.',
        ],
      },
      {
        type: 'h2',
        text: '11. Keep dependencies current',
      },
      {
        type: 'p',
        text: "An old Django or library version can carry known vulnerabilities. I pin versions in `requirements.txt`, run `pip-audit` to check them against known advisories and follow Django's security releases. Enabling Dependabot alerts on GitHub helps too.",
      },
      {
        type: 'h2',
        text: '12. Backups and logs',
      },
      {
        type: 'p',
        text: "Security also means recovering when something goes wrong. Back up the database regularly, test that a backup actually restores, and keep error logs somewhere you'll look at them. An error you never see is a problem you never fix.",
      },
      {
        type: 'h2',
        text: 'The short version',
      },
      {
        type: 'p',
        text: 'Before every Django deploy, I make sure that:',
      },
      {
        type: 'ol',
        items: [
          '`check --deploy` is clean or every warning is understood.',
          '`DEBUG` is off and `SECRET_KEY` comes from the environment.',
          '`ALLOWED_HOSTS` and `CSRF_TRUSTED_ORIGINS` list real domains.',
          'HTTPS, secure cookies and HSTS are on.',
          'The admin is locked down.',
          'Payment callbacks are verified, not trusted.',
          'Dependencies are audited and backups are tested.',
        ],
      },
      {
        type: 'p',
        text: 'It takes less than an hour, and it closes most of the doors attackers try first. If you build with Django for schools, shops or M-Pesa-powered services here in Kenya, make this list part of your release routine.',
      },
    ],
  },
  {
    slug: 'leaked-secrets-github-repos',
    title: 'I leaked secrets in my own GitHub repos. Here’s how I cleaned them up',
    description:
      'How I found committed .env files, API keys, Firebase config, and a Django SECRET_KEY in my own GitHub repos, then rotated keys and tightened the projects.',
    date: '2026-12-31',
    tags: ['Security', 'GitHub', 'Django'],
    body: [
      {
        type: 'p',
        text: 'I used to treat a GitHub repository like a private notebook. If the project was mine, I assumed the files inside it were safe enough. That habit broke the first time I opened an old repo and saw a .env file sitting next to the README, with values I had copied in while I was trying to get a local server running.',
      },
      {
        type: 'p',
        text: 'Nothing dramatic happened in that moment. The repo was still there, the app still ran, and nobody had written to tell me a key was being abused. That is what made it uncomfortable. A leaked secret does not announce itself. It just sits in the history, waiting for someone, or some scanner, to notice it.',
      },
      {
        type: 'h2',
        text: 'What I had actually committed',
      },
      {
        type: 'p',
        text: 'The mistakes were ordinary. I had committed a .env file because the app would not start without it and I wanted the project to be easy to clone. I had pasted an API key into a settings file “just for now.” I had left Firebase config in a place that felt harmless because some of those values are meant to ship in a client app, while other credentials from the same project were not. On a Django project I had committed SECRET_KEY instead of loading it from the environment.',
      },
      {
        type: 'p',
        text: 'I am not going to print any of those values here. If you are cleaning up your own repos, do not paste live keys into a blog post, a chat, or a screenshot either. The useful part is the cleanup, not the leak.',
      },
      {
        type: 'h2',
        text: 'Rotate first, tidy later',
      },
      {
        type: 'p',
        text: 'My first instinct was to delete the file and push. That is not enough. Once a secret has been committed, I treat it as exposed, even if the repository is private now or I delete the file in a later commit. Git history keeps the old blob. Forks, clones, and cached copies can keep it too.',
      },
      {
        type: 'p',
        text: 'So the first job is rotation. I revoke or replace the key in the service that issued it: the API provider, the Firebase or Google Cloud console, the database, the email service, whatever the secret unlocks. For Django, I generate a new SECRET_KEY and restart the app so old sessions and signed values are no longer trusted. Only after the old value is useless do I spend time making the repository look clean.',
      },
      {
        type: 'p',
        text: 'If a key was only ever on my laptop and never committed, rotation is still cheap insurance when I am not sure. Guessing is worse than rotating.',
      },
      {
        type: 'h2',
        text: 'Stop the next leak at the door',
      },
      {
        type: 'p',
        text: 'After rotation I change the project so the same mistake is harder to repeat. Real secrets live in environment variables or a local .env file that Git ignores. The repository gets a .env.example with the variable names and empty or fake placeholder values, so someone cloning the project knows what to set without receiving my credentials.',
      },
      {
        type: 'p',
        text: 'A practical .gitignore for the projects I build usually covers .env, .env.local, and any local settings file that holds keys. I also check that editor backups and exported service-account JSON files are ignored. Firebase client config is a separate judgment: the public web config is not the same thing as a private service account key. I keep the private material out of Git either way.',
      },
      {
        type: 'p',
        text: 'In Django I load SECRET_KEY, database passwords, and email credentials from the environment. In Android and web apps I keep private API secrets on a server I control, not inside the client. A mobile app can be unpacked. Anything inside it should be treated as visible.',
      },
      {
        type: 'h2',
        text: 'Git history is the awkward part',
      },
      {
        type: 'p',
        text: 'Deleting the file in a new commit removes it from the latest tree. It does not remove it from history. Anyone who can read the repository can often still check out the old commit and see the secret. That is why rotation comes first.',
      },
      {
        type: 'p',
        text: 'Rewriting history is possible with tools that purge a file from every commit, but it is disruptive. It changes commit hashes, breaks open pull requests, and does not recall copies that already left GitHub. I only consider a history rewrite after the secret is rotated, and I treat it as cleanup, not as the fix. If the repository was public even briefly, I assume the value was collected.',
      },
      {
        type: 'h2',
        text: 'Let scanners do the boring watching',
      },
      {
        type: 'p',
        text: 'I now turn on secret scanning and push protection where GitHub offers them for the repository. Push protection is useful because it can stop a commit before the secret lands on the remote. Scanning after the fact is still worth having, because I do not catch every mistake myself.',
      },
      {
        type: 'p',
        text: 'I also search my own older repositories on purpose. I look for filenames such as .env, settings.py, google-services.json, and any file with key, secret, or credential in the name. Then I open the history of the suspicious ones. It is slower than trusting memory, and it is how I found leftovers I had forgotten.',
      },
      {
        type: 'h2',
        text: 'What I do before I push now',
      },
      {
        type: 'ul',
        items: [
          'Check git status for .env files and service-account JSON before the first commit of a new project.',
          'Keep a .env.example in the repo and the real .env on my machine only.',
          'Load Django SECRET_KEY and other private settings from the environment.',
          'Rotate immediately if a secret was committed, even if I delete the file afterwards.',
          'Treat history rewriting as optional cleanup after rotation, not as a substitute for it.',
          'Leave secret scanning on so the next slip is louder than my memory.',
        ],
      },
      {
        type: 'p',
        text: 'Most of my public work is ordinary student and client-style projects: school portals, small business sites, Android screens. Those projects still handle passwords, tokens, and config. The discipline is the same whether the repo has ten stars or none.',
      },
      {
        type: 'p',
        text: 'If you want a second pair of eyes on a repository, a deployment, or a small-business setup, write to me from the contact section. I would rather help rotate a key early than explain later why an old commit still matters.',
      },
      {
        type: 'links',
        items: [
          { href: 'https://github.com/paulosamo', label: 'My public GitHub repositories' },
          { href: '/#contact', label: 'Contact me' },
        ],
      },
    ],
  },
  {
    slug: 'building-medcare-android-health-app',
    title: 'Building MedCare: an Android health app with Kotlin, Jetpack Compose and Firebase',
    description:
      'How I structured MedCare, an Android health app, with a Compose navigation graph, Firebase Auth, Firestore, medication reminders, and Firestore security rules.',
    date: '2026-12-31',
    tags: ['Android', 'Kotlin', 'Firebase'],
    body: [
      {
        type: 'p',
        text: 'MedCare is the Android project I use when I want to practise a health-shaped app instead of another brochure website. The public repository is a Kotlin app with sign-in, appointments, a health profile, medication reminders, a hospital directory, and payments. It is a learning build, not a hospital system, and I talk about it that way.',
      },
      {
        type: 'p',
        text: 'The interesting part for me was not any single screen. It was deciding how the screens connect, where identity lives, and what a signed-in person is allowed to read. A health app that looks finished but lets one user open another user’s records is not finished.',
      },
      {
        type: 'h2',
        text: 'Start with the navigation graph',
      },
      {
        type: 'p',
        text: 'I built the interface with Jetpack Compose, so navigation is a graph of routes rather than a pile of activities. The signed-out path is short: splash or start, then sign-in or register. The signed-in path opens the home area, then branches to appointments, health profile, medication reminders, the hospital directory, and payments.',
      },
      {
        type: 'p',
        text: 'I keep route names boring and stable. A route such as reminders or hospital-directory is easier to reason about than a chain of boolean flags. When a user signs out, I send them back to the auth route and clear the back stack so the previous person’s screens are not sitting underneath.',
      },
      {
        type: 'p',
        text: 'Compose makes it tempting to pass whole objects through navigation. I prefer to pass an identifier, then load the record for the current user. That keeps the graph small and makes the security check happen where the data is loaded, not only in the UI.',
      },
      {
        type: 'h2',
        text: 'Firebase Auth is the front door',
      },
      {
        type: 'p',
        text: 'MedCare uses Firebase Authentication for sign-in. The app listens for the current user and treats a missing user as signed out. I do not invent a second session system on top of that. If Auth says there is no user, the navigation graph should not open profile or reminder screens.',
      },
      {
        type: 'p',
        text: 'Registration and sign-in errors need plain messages. A wrong password, a weak password, and a network failure are different problems. I show the person what to try next instead of a generic failure. I also avoid logging tokens or passwords while I debug.',
      },
      {
        type: 'h2',
        text: 'Firestore holds the records that belong to one user',
      },
      {
        type: 'p',
        text: 'Appointments, profile fields, and medication reminders fit naturally in Cloud Firestore. I group a user’s records under that user’s id so a query starts from the signed-in account. The hospital directory is different: it is reference data, so it can be readable more widely, but it still should not be writable by every client.',
      },
      {
        type: 'p',
        text: 'I keep documents small and explicit. A reminder has a medicine name, a time, and whether it is active. An appointment has a date, a place, and a status. When the shape is clear, the Compose screen can render it without guessing, and the security rules can check the same fields.',
      },
      {
        type: 'h2',
        text: 'Medication reminders need a notification, not only a list',
      },
      {
        type: 'p',
        text: 'A reminder that only exists inside the app is easy to miss. For MedCare I schedule a local notification for the reminder time so the phone can surface it even when the person is not staring at the reminders screen. The reminder record stays the source of truth. The notification is the nudge.',
      },
      {
        type: 'p',
        text: 'Android notification permission matters here. On newer Android versions the app has to ask before it can post notifications. If the person declines, the reminder can still live in the list, but I should not pretend the phone will interrupt them. I also cancel or reschedule the notification when a reminder is edited or turned off, otherwise the old time keeps firing.',
      },
      {
        type: 'h2',
        text: 'Security rules are part of the feature',
      },
      {
        type: 'p',
        text: 'Client checks are not enough. A modified client can skip my Compose screens and talk to Firestore directly. Firestore security rules are where I say that a signed-in user can read and write only their own profile, appointments, and reminders. A request with no auth, or with a different user id, should fail.',
      },
      {
        type: 'p',
        text: 'I write the rules to match the data layout. If reminders live under users/{userId}/reminders, the rule should require request.auth.uid to equal userId. I also validate that required fields exist and that a user cannot reassign a document to someone else. Directory data can allow reads and deny client writes if I maintain that list myself.',
      },
      {
        type: 'p',
        text: 'I test the rules with the cases that matter: owner can read, stranger cannot read, signed-out user cannot write, and a user cannot change the owner field. If a rule is hard to explain, it is usually too loose.',
      },
      {
        type: 'h2',
        text: 'What I would keep if I rebuilt it',
      },
      {
        type: 'ul',
        items: [
          'A navigation graph that separates signed-out routes from signed-in routes.',
          'Firebase Auth as the only source of the current user.',
          'Firestore paths that start from the signed-in user id.',
          'Reminder notifications that follow the saved reminder, including edits and deletes.',
          'Security rules that enforce the same ownership the UI assumes.',
        ],
      },
      {
        type: 'p',
        text: 'MedCare is still a portfolio Android app. It is useful because it forced me to connect Kotlin, Compose, Firebase, and a few security habits in one place. The repository is public if you want to read the code.',
      },
      {
        type: 'links',
        items: [
          { href: 'https://github.com/paulosamo/Med_Care', label: 'MedCare on GitHub' },
          { href: '/#work', label: 'See the project on this site' },
          { href: '/#contact', label: 'Contact me' },
        ],
      },
    ],
  },
  {
    slug: 'cybersecurity-basics-kenyan-small-business',
    title: 'Cybersecurity basics every Kenyan small business should get right',
    description:
      'Practical security habits for Kenyan small businesses: M-Pesa and SIM-swap awareness, phishing, passwords and 2FA, backups, updates, and Wi-Fi.',
    date: '2026-12-31',
    tags: ['Security', 'Kenya', 'Small business'],
    body: [
      {
        type: 'p',
        text: 'Most small businesses I talk to in Kenya are not trying to run a security department. They are trying to sell, deliver, pay suppliers, and keep the shop or office open. The problem is that the same phone and laptop that run the business also hold M-Pesa, email, WhatsApp, and customer records. A simple mistake on any one of those can stop the day.',
      },
      {
        type: 'p',
        text: 'I founded PAULOSA Technologies Ltd to work on cybersecurity, data protection, and practical IT. The advice below is the short list I would want a shop, clinic, school office, or small agency to get right before buying anything complicated.',
      },
      {
        type: 'h2',
        text: 'Treat M-Pesa and SIM-swap messages as hostile until proven otherwise',
      },
      {
        type: 'p',
        text: 'A lot of local fraud starts with a phone call or SMS that sounds official. Someone claims to be from Safaricom, a bank, or a supplier. They ask for a PIN, a one-time code, or a remote-support session. They may already know the business name, which makes the message feel real.',
      },
      {
        type: 'p',
        text: 'M-Pesa PIN and confirmation codes are not for sharing. A genuine support process does not need your PIN. If the line suddenly stops receiving SMS, or the phone shows no service when it should, treat that as urgent. A SIM swap can move the number, and the number is often the key to mobile money and account recovery.',
      },
      {
        type: 'p',
        text: 'Write down the official numbers you already trust, and call those. Do not use the number that just messaged you. If staff handle payments, agree on a second check for any change of paybill, till, or supplier account. A WhatsApp message that says “we changed our M-Pesa details” is a common way to redirect money.',
      },
      {
        type: 'h2',
        text: 'Phishing is usually a hurry, not a masterpiece',
      },
      {
        type: 'p',
        text: 'Phishing emails and messages often pretend to be an invoice, a parcel, a tax notice, or a shared document. The link looks close to the real site. The message asks you to sign in quickly. Slow down and look at the address before you type a password. If the request is unexpected, open the real app or site yourself instead of using the link.',
      },
      {
        type: 'p',
        text: 'Staff should know they can pause and ask. A business that punishes people for checking will train them to click.',
      },
      {
        type: 'h2',
        text: 'Use long passwords and turn on 2FA',
      },
      {
        type: 'p',
        text: 'Email is the master key for many small businesses. If someone enters the Gmail or Outlook account, they can reset other services. Use a unique password for email, and turn on two-factor authentication. An authenticator app is better than SMS where you can use one, because SMS depends on the phone number staying yours.',
      },
      {
        type: 'p',
        text: 'Do not reuse the M-Pesa PIN, the Wi-Fi password, and the email password. A password manager helps if several people need access without writing secrets in a notebook by the till. Shared accounts should be rare. When someone leaves, change the passwords they knew.',
      },
      {
        type: 'h2',
        text: 'Backups are how you survive a bad day',
      },
      {
        type: 'p',
        text: 'If the only copy of invoices, student records, or customer orders lives on one laptop, that laptop is a single point of failure. Keep a backup that is not always plugged into the same machine. An external drive that you connect only while backing up, or a reputable cloud account with 2FA, is enough to start.',
      },
      {
        type: 'p',
        text: 'Test a restore once. A backup you have never opened is a hope, not a plan. Also decide who is allowed to restore files, so a rushed staff member does not overwrite the good copy with an empty folder.',
      },
      {
        type: 'h2',
        text: 'Updates close doors you forgot were open',
      },
      {
        type: 'p',
        text: 'Phones, Windows, browsers, routers, and point-of-sale apps all need updates. Attackers reuse known holes. Turn on automatic updates where you can, and restart when the device asks. An old Android phone used only for M-Pesa still needs a lock screen and updates.',
      },
      {
        type: 'p',
        text: 'Remove apps and browser extensions you do not use. Each extra app is another place a permission can be abused.',
      },
      {
        type: 'h2',
        text: 'Separate the guest Wi-Fi from the business Wi-Fi',
      },
      {
        type: 'p',
        text: 'If customers use the same Wi-Fi as the till computer, you have invited every visitor onto the business network. Use a guest network for customers. Change the router admin password from the default printed on the device. Use WPA2 or WPA3, not an open network with a friendly name.',
      },
      {
        type: 'p',
        text: 'The router is easy to ignore because it has no screen. It is still the door into the office.',
      },
      {
        type: 'h2',
        text: 'A short weekly habit',
      },
      {
        type: 'ul',
        items: [
          'Confirm that email and payment accounts still have 2FA turned on.',
          'Check that last night’s backup actually finished.',
          'Look at recent M-Pesa and bank messages for payments nobody on the team made.',
          'Install pending phone and computer updates.',
          'Remind staff not to share PINs, OTPs, or passwords on a call.',
        ],
      },
      {
        type: 'p',
        text: 'None of this requires a large budget. It requires someone to own the habit. If your business wants help reviewing accounts, devices, backups, or staff awareness, PAULOSA Technologies Ltd works on cybersecurity, data protection, and IT support in Kenya. You can also reach me directly from the contact section on this site.',
      },
      {
        type: 'links',
        items: [
          { href: 'https://v0-paulosatech.vercel.app/', label: 'PAULOSA Technologies' },
          { href: '/#contact', label: 'Contact me' },
        ],
      },
    ],
  },
]

export function getPost(slug) {
  return posts.find((post) => post.slug === slug) || null
}

export function postPath(slug) {
  return `/blog/${slug}/`
}
