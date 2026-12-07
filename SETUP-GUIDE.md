# UFH Guest Tracker: go-live guide (nothing to install)

The database (Supabase) is already created and secured. What is left: put the two site files online, then create your owner login.

## Your Supabase project (already done)
- Project name: ufh-tracker (free plan, Mumbai)
- Address: https://fpauxupyuoqexmneermg.supabase.co
- The tables and security rules are applied (see supabase-setup.sql, kept as a backup).
- The site files already contain the address and the public key. Never paste a secret or service_role key anywhere.

## Who can see what
| Person | Can do |
|---|---|
| Anyone with the link | See the dashboard, overtime, completed, cancelled and history pages with participant details, except phone numbers, payments and amounts. Cannot change anything. |
| Staff (login) | Everything above, plus phone numbers, check-in, bulk entry, mark out, add time, cancel, and edit all participant details including times. Sees the amount still to collect and Paid / Pending for each participant, and can mark Paid or Pending. Can give discounts (play time only). Never sees revenue totals, prices, reports or the bill history. |
| Admin (login) | Everything, including the full bill, discounts, payments, revenue, statistics, the customer database, prices, and Staff & access. |

## Updating the site later
Whenever you receive new files, open your GitHub repository, upload the new `index.html` and `app.js` over the old ones (Add file, Upload files), and commit. Vercel republishes in about a minute. Press Ctrl+Shift+R on the site to refresh.

## Step 1: put the site online (GitHub, then Vercel)
A Vercel project called **ufh-tracker** already exists in your Vercel account (empty, public, no login wall).

1. Go to https://github.com and sign in. Click **New repository**, name it `ufh-tracker`, choose **Private**, click **Create repository**.
2. On the new page click **uploading an existing file**. Drag in `index.html`, `app.js` and `README.md` from the `ufh-tracker` folder. Click **Commit changes**.
3. Open https://vercel.com, open the project **ufh-tracker**, then **Settings**, then **Git**, then **Connect Git Repository**, and choose your `ufh-tracker` repository.
4. Vercel builds it. Leave all build settings empty (no framework, no build command). When it says Ready, your address is shown, usually https://ufh-tracker.vercel.app.

If you prefer, you can instead drag the folder into Vercel's drag-and-drop deploy, or Netlify Drop at https://app.netlify.com/drop (sign up free so the site is not deleted after an hour).

## Step 2: create your owner login
1. Open your site address and click **Staff login**, then **First time? Create the owner account**.
2. Enter a password. The email is ufih.bg@gmail.com.
3. Supabase sends a confirmation email to that address. Click the link in it, then come back and sign in. You become Admin automatically.

## Step 3: two Supabase settings (in the Supabase dashboard)
1. **Authentication, then URL Configuration:** set **Site URL** to your Vercel address (so password-reset and confirmation emails come back to your site).
2. **Authentication, then Sign In / Providers, then Email:** by default new staff must confirm their email before first sign-in. If you would rather they can sign in straight away with the password you give them, switch **Confirm email** off. Do this only after your owner account exists.

## Step 4: set up and add staff
1. Open **Settings** and enter your real play prices, socks prices and card prices. The numbers at the start are examples.
2. Open **Staff & access**, add each person (name, email, starting password, role) and tell them their login. **Disable** removes access immediately. People can change their own password with the **Password** button.

## Daily flow
Staff check participants in (single or Bulk entry). Every entry counts as one participant. Choose the time (30 min, 1 hour, 2 hours or Custom), and set the **Check-in time** if the participant goes in later than now (use Now, +5, +10, +15 min, or type the time). In Bulk entry there is one group check-in time, and each participant can have their own if different.

Each participant shows the **Bill amount** and **Amount due** with a **Pending** or **Paid** status. At check-in choose **Pending**, **Paid by Cash** or **Paid by UPI** (in Bulk entry one choice for the whole group at the end). If someone pays part in cash and part by UPI, click **Part payment**: two boxes open for the Cash amount and the UPI amount, and the balance stays Pending. In Bulk entry the amounts are for the whole group and are shared out participant by participant, cash first. The same Part payment choice is on the **Payment** screen for paying the rest later. Later, open **Payment** and choose Paid by Cash or Paid by UPI when the money is received. Amount due drops to zero once paid.

**Editing after the participant has finished:** open Edit. Changing the socks size, card, play area or birthday free play updates the bill automatically. If the bill goes up, only the extra shows as Pending until it is paid. Changing the payment method (Cash or UPI) moves what was received to the chosen method. Time changes do not change the bill.

Discounts can be given by staff and admins (5%, 10%, 15%, 20% or a custom percent or amount). They apply to play time only, never to socks or the card price. Open **Payment** on a participant to change a discount later; leave it on "No change" to keep the current one.

## New in this release
- **Pause button:** on a running card, press **Pause** to stop the timer and **Resume** to continue. Paused time is not counted. A participant can be marked out while paused. Pause is not available once time is up.
- **Quick entry:** four one-tap buttons on the dashboard (the most common combinations). Tap one, enter the name and payment type, and start. Change them under **Settings, Quick-entry shortcuts**.
- **Offers:** under **Settings, Offers**, add, change or switch off offers. Each has a name, a percentage (on play time only), days, hours, time lengths, play areas and an "ID card must be shown" tick. The Student offer (20%, Monday to Friday, 10 AM to 6 PM, 1 hour and 2 hours) is set up already. At check-in choose the offer; it applies automatically when everything matches, and the form says why when it does not. In Bulk entry each participant has their own Offer choice. Entries already saved never change when an offer is edited.
- **Invoices and wristband slips:** in **History** or **Completed**, tick participants. Staff and admin can **Print wristband slips**; admin can **Create invoice** for only the ticked participants (print or save as PDF). Each card also has a **Slip** button. Business name, address, phone and GST number come from **Settings, Business details**.
- **WhatsApp reminders:** always **No** unless you choose Yes for a participant (needs a phone number). When their time is nearly up, a green bar appears with **Send on WhatsApp**: it opens WhatsApp with the message ready and you press Send. The message is editable in Settings.

## Prepaid cards, daily report and finance
- **Prepaid cards** (tab for staff and admin): **+ New card** with the card number, name, phone and an optional first top-up (amount, optional bonus, paid by Cash or UPI). **Top up** adds money later. At check-in choose **From prepaid card** and type the card number, or use **Payment, From prepaid card** later. If the balance is less than the bill, the balance is taken and the rest stays Pending. Admin also sees **History** and **Adjust** and the total balance held on all cards.
- **Daily report** (admin): pick a date to see check-ins, cash and UPI received (bills and prepaid top-ups), money paid from prepaid cards (shown separately, not counted twice), pending amounts, extra time and discounts by offer. **Print report** prints or saves a PDF.
- **Finance (private):** only the owner login (ufih.bg@gmail.com) can open it, and no other admin can see its data. Sign in, then **tap the logo 7 times quickly**. The first time you choose a finance password; after that it asks for the password every time. It has Overview, Attendance, Salaries, Income and expenses, and Loans, all from September 2026. Salary: payable = salary minus salary divided by days in the month for each absent day (half day 0.5), minus advances; an unmarked day counts as present; salary for a month is paid on the pay day of the next month. Park income comes from the bills and prepaid top-ups automatically; you add other income, rent and other expenses yourself. Loans track outstanding, EMI, next due date and short-term loans; each payment is split into interest and principal.

## Changing prices
Open **Settings**, change the numbers, choose **New prices apply from** (leave it on now to start straight away, or pick a later time such as the 1st of next month) and press **Save settings**.

- **Entries already saved never change.** Their bill was fixed when they checked in.
- Check-ins from that time onward use the new prices.
- If you later edit an older participant (for example change their socks) or add extra time to them, the app uses the prices that were in effect on their own check-in date, not today's prices.
- **Price history** at the bottom of Settings lists every change with its start time, marked Current, Scheduled or Earlier.
- Saving Settings without changing any price (for example only the business name) does not create a new price version.

## Good to know
- Search needs the Search button: choose filters, type a name, press Search or Enter.
- Cancelled entries are never counted in any total.
- The free Supabase plan has limits (database size, data transfer, and projects that sit unused may be paused). Check the current limits in your Supabase billing page. Use Export CSV on History each month as a backup.
- Entries made while the internet is down are not saved. Staff will see an error and should re-enter them.
- Keep date and time set automatically on every device so the countdowns agree.

## If something goes wrong
| What you see | What to do |
|---|---|
| Setup needed screen | The files are missing the CONFIG block. Re-upload app.js. |
| "The database refused access" | The database setup was not applied. Run supabase-setup.sql in Supabase, SQL Editor. |
| "This account has not been added yet" | An admin must add that email under Staff & access. |
| "Email not confirmed" | The person must click the confirmation link in their email, or switch off Confirm email (Step 3). |
| Reset link goes to the wrong page | Set the Site URL (Step 3). |
| Public page is empty | Wait a few seconds, then check the Data loaded choice on History. |

## Release 4: pre-bookings, bulk check-out, undo, quick expense

**Pre-bookings (staff and admin).** Open the Bookings tab, press + New booking, enter name, phone, visit date (today up to 30 days ahead), expected time, play area, duration, socks and customer type. On the visit day the booking appears as a button above the dashboard ("Bookings today, tap to check in"). Tap it; the check-in form opens already filled in. Press Check in when the guest arrives and the booking closes automatically. Bookings can be edited or cancelled in the Bookings tab. A booking not checked in the same day stays visible under "Earlier" until it is checked in or cancelled.

**Check-out.** Individual Mark out is unchanged. For groups, tick the Select box on each card (Dashboard or Time's up tab), or use Select all playing or Select time's up, then Check out selected and confirm. Paused guests are handled correctly.

**Undo check-out.** In Completed or History, press Undo check-out on a guest who was marked out by mistake. The guest returns to Playing and the time since check-out is not counted.

**+ Expense (owner login only).** The button on the dashboard saves an expense (amount, category, note, date) straight into Finance. Other admins and staff do not see the button.

**Low prepaid balance.** Cards with a balance below ₹200 show Low in red.

Deployment: upload index.html and app.js to GitHub, wait for Vercel to show Ready, then press Ctrl+Shift+R. The database change is already applied.

## Release 5: website bookings in the tracker

Paid, confirmed bookings from the booking website appear automatically in the **Bookings** tab and in the "Bookings today" bar (marked WEBSITE). On the visit day tap the booking, review the visitors and amounts, tick the student ID box if a student offer applies, and press **Check in all**. One entry is created per visitor (play area, socks size, duration, phone, new or existing customer, premium card for the first visitor, student offer). Age, weight, website code and coupon go into each entry's remark. The amount paid online is recorded as received by UPI; if it is less than the tracker bill the balance stays Pending, and the dialog shows the difference. The website booking is stamped as checked in, so it cannot be checked in twice. Unpaid, held, cancelled and already checked-in bookings are not shown. Website prices and tracker prices should match; check both if the dialog shows a difference. The website itself was not changed. Upload index.html and app.js, wait for Vercel Ready, then press Ctrl+Shift+R.

## Release 6: finance upgrades (owner login)

**Expense dropdown.** Category list: Salary, E-bill, Rent, Interest, EMI, Water, Repairs & maintenance, Cleaning, Snacks & supplies, Marketing, Transport, Other (income: Party / event, Canteen / snacks, Other income). Every expense, income, salary payment and loan payment now records how it was paid: Cash, UPI or Bank transfer. The dashboard + Expense button uses the same list.

**Import earlier expenses.** Finance, Income & expenses, Import expenses (CSV). Download the template, fill Date, Category, Amount, Mode, Note (one row per expense), save as CSV and choose the file. A preview shows the count, total, categories and problem rows before anything is saved; rows already saved are skipped. Dates from January 2025 onward are accepted. Months before the tracker started show expenses only (park income exists from the day the tracker was used).

**Export CSV.** Choose This month or All months, then Export income CSV (park bills cash and UPI, prepaid top-ups cash and UPI, other income cash and UPI, totals) or Export expenses CSV (date, category, description, mode, cash, UPI, bank / not stated, amount, interest part, totals; includes salaries and loan payments).

**Loans.** Types: EMI loan, Short-term loan, Hand loan (interest per year or per month). For EMI loans enter the total number of EMIs and how many were paid before using the tracker; the table shows EMIs paid (for example 5 of 24, 19 left) and each payment you record adds one. Present due shows the EMI due now for EMI loans (when the EMI day has come and this month is unpaid) and the outstanding amount, with monthly interest, for hand and short-term loans. Overview also shows Received / Paid by cash and UPI and Expenses by category.

## Release 7: socks inventory and finance dashboard

**Inventory tab (staff and admin).** Shows Small, Medium and Large socks in stock, sold today, average sales per day and days of stock left. Stock goes down automatically for every non-cancelled entry with socks and returns if an entry is cancelled. Admin: Set stock count (the starting point per size, do this first), Add stock (pairs, total cost, optional expense in Finance for the owner), Adjust (damaged, lost, given free, correction), Low-stock levels, and a history with Remove. Staff see counts only, not costs. A red "Low socks stock" bar appears on the dashboard when a size reaches its alert level.

**Finance, Dashboard tab (owner).** KPI cards (income, expenses, profit and margin, visitors, park income per visitor, average per active day) with change against last month; daily income and expense chart; last 6 months; where the money went; income and expenses by cash and UPI; average bills by weekday; check-ins by hour; and written insights.
