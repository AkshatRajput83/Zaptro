# 🚀 EMAIL NOTIFICATIONS - QUICK START (5 MINUTES)

## What You Need to Do

Your contact form is **ready to send real emails**! Just follow these 4 simple steps:

---

## ✅ Step 1: Create EmailJS Account (2 min)
Go to: https://www.emailjs.com/
- Click "Sign Up Free"
- Register with email
- Verify email address
- Done! ✅

---

## ✅ Step 2: Connect Gmail Account (1 min)
In EmailJS Dashboard:
1. Go to **Services** (left sidebar)
2. Click **Add Service**
3. Select **Gmail**
4. Click **Connect Account**
5. Choose your Gmail account
6. Click **Allow**
7. Click **Create Service**
8. **Copy the Service ID** (looks like: `service_xxxxxxxxxx`)

---

## ✅ Step 3: Create Email Template (1 min)
In EmailJS Dashboard:
1. Go to **Email Templates** (left sidebar)
2. Click **Create New Template**
3. Paste this template:

```
Subject: {{subject}}

Customer Name: {{from_name}}
Customer Email: {{from_email}}

Message:
{{message}}

---
Reply to: {{reply_to}}
```

4. Click **Save**
5. **Copy the Template ID** (looks like: `template_xxxxxxxxxx`)

---

## ✅ Step 4: Get Your Keys (1 min)
In EmailJS Dashboard:
1. Click **Account** (left sidebar)
2. Look for **API Keys** or **Account**
3. Find **Public Key** (looks like random characters)
4. **Copy all three:**
   - Service ID
   - Template ID  
   - Public Key

---

## 📝 Step 5: Add to `.env.local` File

Open: `c:\Users\Akshat Rajput\Desktop\ak\ecommerce\.env.local`

Paste this and replace with your keys:

```env
VITE_EMAILJS_SERVICE_ID=service_YOUR_SERVICE_ID_HERE
VITE_EMAILJS_TEMPLATE_ID=template_YOUR_TEMPLATE_ID_HERE
VITE_EMAILJS_PUBLIC_KEY=YOUR_PUBLIC_KEY_HERE
VITE_OWNER_EMAIL=your-email@gmail.com
```

**Example (after filling):**
```env
VITE_EMAILJS_SERVICE_ID=service_abc123xyz
VITE_EMAILJS_TEMPLATE_ID=template_def456xyz
VITE_EMAILJS_PUBLIC_KEY=a1b2c3d4e5f6g7h8i9j0
VITE_OWNER_EMAIL=akshatrajput1104@gmail.com
```

---

## 🎯 Step 6: Test It! (1 min)

1. **Restart the dev server:**
   ```
   npm run dev
   ```

2. **Open the Contact Page:**
   Go to: http://localhost:5175/contact

3. **Fill the form:**
   - Name: Your Name
   - Email: your-email@gmail.com
   - Subject: Test Message
   - Message: This is a test

4. **Click "Send Message"**

5. **Check your email** - You should receive the email in 10 seconds! ✅

6. **Check the test email address** - Should get confirmation email ✅

---

## ✨ That's It!

Your contact form now sends **real emails** to your inbox! 🎉

### What Happens Now:

1. **Customer submits form** → Email goes to your inbox
2. **You see toast notification** → "✅ Message sent successfully!"
3. **Customer gets confirmation** → Auto-reply email sent
4. **You can reply** → Click reply in your email to respond

---

## 🆘 Quick Troubleshooting

### Email not arriving?
- [ ] Check `.env.local` has all 4 keys
- [ ] Restart dev server (`npm run dev`)
- [ ] Check spam folder
- [ ] Check EmailJS dashboard for errors

### Getting red error message?
- [ ] Check keys are correct (copy/paste carefully)
- [ ] Verify Gmail service is connected in EmailJS
- [ ] Verify email template was created
- [ ] Check browser console for specific error (F12)

### Still not working?
See full guide: `EMAIL_SETUP_GUIDE.md`

---

## 📊 Email Limits

**Free Plan:**
- 200 emails/month
- Perfect for testing and small business
- Upgrade anytime if needed

---

## 🎊 Success!

Your e-commerce site now has **working email notifications**! 

**Next:** Deploy to production and start receiving customer messages! 🚀

---

*Time to setup: ~5 minutes*  
*No coding required!*  
*All info in this file*
