# SKD India CMS — Admin Guide (day to day)

Open the admin panel at **http://localhost:4000/admin** (or your deployed
backend URL + `/admin`) and sign in with your admin email and password.
Everything you publish here reaches the website on its next build.

## The rule that matters

Only rows that are **Published and Verified** appear on the public website.
A draft, an unverified record, an unapproved collaboration, or a written
testimonial without publication permission is invisible to visitors — use
that to prepare content safely and publish it when it is ready.

## Dashboard

Shows how many records exist per section and how many are live. Click any
card to open that section.

## Add or edit content

1. Open the section (Companies, Projects, Delivered Projects, Testimonials,
   Collaborations, Leadership) and click **+ New** or **Edit**.
2. Fill in the fields. **Slug** can be left blank — it is generated from the
   name/title. Slugs must be unique.
3. Set **Published** and **Verified** when the record is ready for the site.
4. Click **Save**. Then rebuild the website (`npm run build` at the repo
   root) for the change to go live — edits appear on the next build, not
   instantly — and restart the standalone server if it is running.

## Images

In any image field, either paste an image URL or click **Upload** and pick a
JPG, PNG, WebP or GIF (max 5 MB). The file is stored on the CMS server and
the field is filled with its `/uploads/…` URL. A preview shows below the
field.

## Logos for partners

In **Collaborations**, a partner shows as a text wordmark while **Show as
text wordmark** is on. When you have the official logo file, upload it into
the **Logo** field and switch the wordmark off — the marquee then renders
the image. Only upload a logo you have permission to use.

## Video testimonials

In **Testimonials**, choose kind **YouTube video** and paste the video URL
(watch, youtu.be or Shorts link). The field validates the link live and
shows the real thumbnail when it is valid. The website opens the video in a
player when a visitor clicks it.

## Written testimonials

Choose kind **Written story** and paste the customer's **exact approved
words**. Tick **Publication permission confirmed** only when the customer
has actually confirmed it — a written story cannot be published without it
(the CMS refuses to publish it, even if you tick Published).

## Delivered projects

A completed development goes in **Delivered Projects**, never as a Project
with status "delivered". Fill in the delivery year/date, a real completion
photograph, and the completion details. Ongoing and upcoming developments
stay in **Projects** — the two lists are kept strictly separate so a
development under construction is never shown as completed.

## Change your password

Click your name (top right) → **Change password**. Passwords must be 10+
characters with a lowercase letter, an uppercase letter and a number.

## Sign out

Click **Sign out** (top right). Sessions last 8 hours.
