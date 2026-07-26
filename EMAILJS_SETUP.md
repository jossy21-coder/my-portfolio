# EmailJS setup

Create a free account at https://www.emailjs.com/ then:

## 1. Add an email service
1. Go to **Email Services** → **Add New Service**
2. Choose **Gmail** (recommended for `yosefmihiret21@gmail.com`)
3. Connect your Gmail and click **Create Service**
4. Copy the **Service ID** (looks like `service_xxxxxxx`)

## 2. Create a template
1. Go to **Email Templates** → **Create New Template**
2. Set **To Email** to: `yosefmihiret21@gmail.com`
3. Set **Reply To** to: `{{reply_to}}`
4. Use this content:

**Subject**
```
Portfolio inquiry from {{from_name}}
```

**Content**
```
New message from your portfolio contact form.

Name: {{from_name}}
Email: {{from_email}}

Message:
{{message}}
```

5. Save and copy the **Template ID** (looks like `template_xxxxxxx`)

## 3. Get your public key
1. Go to **Account** → **General**
2. Copy the **Public Key**

## 4. Add keys to `.env.local`
Open `.env.local` in the project root and paste:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_xxxxxxx
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```

## 5. Restart the dev server
Env vars only load on startup:

```bash
npm run dev
```

The “EmailJS not configured” note on the Contact section should disappear. Send a test message from the form.
