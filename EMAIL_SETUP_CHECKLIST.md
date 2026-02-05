# 📋 EMAIL SETUP CHECKLIST - FOLLOW STEP BY STEP

## ✅ PART 1: CREATE EMAILJS ACCOUNT (2 minutes)

- [ ] Go to https://www.emailjs.com/
- [ ] Click "Sign Up Free" button
- [ ] Enter your email address
- [ ] Create password
- [ ] Check email for verification link
- [ ] Click verification link
- [ ] Verify email address
- [ ] Login to EmailJS dashboard
- [ ] Dashboard loads successfully

**Status:** ✅ Account Ready

---

## ✅ PART 2: CONNECT GMAIL SERVICE (2 minutes)

In EmailJS Dashboard:
- [ ] Click "Services" (left sidebar)
- [ ] Click "Add Service" button
- [ ] Select "Gmail" from list
- [ ] Click "Connect Account"
- [ ] Select your Gmail account
- [ ] Click "Allow" to authorize EmailJS
- [ ] Service shows "Connected"
- [ ] Go back to Services page
- [ ] Find your service in the list
- [ ] **COPY** the Service ID (format: `service_xxx...`)
- [ ] Save Service ID somewhere safe

**Save this:** `service_________________`

**Status:** ✅ Gmail Connected

---

## ✅ PART 3: CREATE EMAIL TEMPLATE (1 minute)

In EmailJS Dashboard:
- [ ] Click "Email Templates" (left sidebar)
- [ ] Click "Create New Template"
- [ ] Give it a name (e.g., "Contact Form")
- [ ] Copy this template code:

```
Subject: {{subject}}

Customer Name: {{from_name}}
Customer Email: {{from_email}}

Message:
{{message}}

---
Reply to: {{reply_to}}
```

- [ ] Paste code in template editor
- [ ] Click "Save"
- [ ] Template ID shows at top of page
- [ ] **COPY** the Template ID (format: `template_xxx...`)
- [ ] Save Template ID somewhere safe

**Save this:** `template_________________`

**Status:** ✅ Template Created

---

## ✅ PART 4: GET PUBLIC KEY (1 minute)

In EmailJS Dashboard:
- [ ] Click "Account" (left sidebar)
- [ ] Look for "API" or "Keys" section
- [ ] Find "Public Key"
- [ ] **COPY** the Public Key (long alphanumeric string)
- [ ] Save Public Key somewhere safe
- [ ] Note: Do NOT copy Private Key (that's different)

**Save this:** `_____________________`

**Status:** ✅ Keys Collected

---

## ✅ PART 5: UPDATE .env.local FILE (1 minute)

Open this file:
`c:\Users\Akshat Rajput\Desktop\ak\ecommerce\.env.local`

Replace the values with your keys:

```env
VITE_EMAILJS_SERVICE_ID=service_PASTE_YOUR_SERVICE_ID_HERE
VITE_EMAILJS_TEMPLATE_ID=template_PASTE_YOUR_TEMPLATE_ID_HERE
VITE_EMAILJS_PUBLIC_KEY=PASTE_YOUR_PUBLIC_KEY_HERE
VITE_OWNER_EMAIL=your-email@gmail.com
```

**Example (after filling):**
```env
VITE_EMAILJS_SERVICE_ID=service_a1b2c3d4
VITE_EMAILJS_TEMPLATE_ID=template_e5f6g7h8
VITE_EMAILJS_PUBLIC_KEY=i9j0k1l2m3n4o5p6q7r8
VITE_OWNER_EMAIL=akshatrajput1104@gmail.com
```

- [ ] Service ID pasted correctly
- [ ] Template ID pasted correctly
- [ ] Public Key pasted correctly
- [ ] Your email address entered
- [ ] File saved (Ctrl+S)
- [ ] No typos or extra spaces

**Status:** ✅ Configuration Complete

---

## ✅ PART 6: RESTART DEV SERVER (30 seconds)

- [ ] Open terminal in project folder
- [ ] Run: `npm run dev`
- [ ] Wait for "ready in" message
- [ ] See URL: http://localhost:5175/

**Status:** ✅ Dev Server Running

---

## ✅ PART 7: TEST EMAIL SENDING (2 minutes)

1. **Open contact page:**
   - [ ] Go to http://localhost:5175/contact
   - [ ] Page loads successfully
   - [ ] Form visible

2. **Fill test form:**
   - [ ] Name: John Test
   - [ ] Email: test@gmail.com (use YOUR email)
   - [ ] Subject: Test Message
   - [ ] Message: This is a test message

3. **Submit form:**
   - [ ] Click "Send Message" button
   - [ ] Loading state appears
   - [ ] Success toast appears
   - [ ] Form clears (all fields empty)

4. **Check email:**
   - [ ] Wait 10 seconds
   - [ ] Check your email inbox
   - [ ] Email from customer (test@gmail.com) arrived ✅
   - [ ] Email contains: name, subject, message ✅

5. **Check auto-reply:**
   - [ ] Go to the test email account (test@gmail.com)
   - [ ] Check inbox (might take 10-30 seconds)
   - [ ] Should have confirmation email ✅

6. **Check browser:**
   - [ ] Open DevTools (F12)
   - [ ] Go to Console tab
   - [ ] No red errors showing ✅

**Status:** ✅ Email System Working!

---

## ✅ PART 8: VERIFY EVERYTHING WORKS

Run through checklist one more time:

- [ ] Form submits without error
- [ ] Success notification appears
- [ ] Form clears automatically
- [ ] Email arrives in your inbox (within 10 seconds)
- [ ] Email contains all form data
- [ ] Auto-reply arrives (within 30 seconds)
- [ ] No errors in console
- [ ] Can reply to email directly

**Status:** ✅ Everything Working!

---

## 🎯 TROUBLESHOOTING QUICK FIXES

### Email not arriving?
- [ ] Check .env.local has all 4 keys
- [ ] Restart dev server: `npm run dev`
- [ ] Check spam folder
- [ ] Wait 30 seconds and refresh
- [ ] Check EmailJS dashboard for errors

### Getting error message?
- [ ] Check key format is correct (service_xxx, template_xxx)
- [ ] Verify no extra spaces in .env.local
- [ ] Check Gmail service shows "Connected" in EmailJS
- [ ] Look at browser console error (F12)

### Form won't submit?
- [ ] Fill all required fields (name, email, message)
- [ ] Check browser console for errors
- [ ] Verify .env.local exists
- [ ] Try refreshing page (Ctrl+F5)

### Still stuck?
- [ ] Read: EMAIL_SETUP_GUIDE.md
- [ ] Read: EMAIL_FLOW_DIAGRAM.md
- [ ] Check browser console (F12 → Console)

---

## 📊 FINAL VERIFICATION

After setup, you should have:

**Files Created:**
- [ ] .env.local ← Contains your keys

**Packages Installed:**
- [ ] @emailjs/browser ← Email sending

**Code Updated:**
- [ ] src/pages/Contact.jsx ← Email logic added

**Verified Working:**
- [ ] Contact form loads ✅
- [ ] Form submits without error ✅
- [ ] Email arrives in inbox ✅
- [ ] Auto-reply sent ✅
- [ ] No console errors ✅

---

## 🎊 COMPLETION STATUS

```
SETUP COMPLETE! ✅

Email notifications are now active!

Customers can contact you → You receive emails → You can respond

Your e-commerce platform is production-ready! 🚀
```

---

## 📞 QUICK REFERENCE

| Need Help? | Check This |
|-----------|-----------|
| 5-min setup | EMAIL_QUICK_START.md |
| Complete guide | EMAIL_SETUP_GUIDE.md |
| Technical details | EMAIL_FLOW_DIAGRAM.md |
| Errors/issues | EMAIL_SETUP_GUIDE.md → Troubleshooting |

---

## ✨ YOU'RE DONE!

Congratulations! Your contact form now sends real emails! 🎉

**Next:**
1. Deploy to production
2. Start receiving customer inquiries
3. Build your business!

---

*Checklist Version: 1.0*  
*Last Updated: Email Integration Complete*  
*Status: Ready for Production*
