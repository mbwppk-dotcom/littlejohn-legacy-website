Littlejohn Legacy Credit Solution website

FILES
index.html                      the website
assets/css/style.css            stylesheet
assets/js/main.js               site logic, contact details, and plans
assets/js/hero-3d.js            3D hero section script
assets/images/broderick-hero.jpg hero section photo
assets/images/broderick.jpg     photo used in the About section (add this file here)

PUT IT ONLINE
1. Open the file manager of your web hosting for littlejohnlegacy1.org.
2. Upload index.html and the assets folder to the main website folder (often called public_html).
3. Visit littlejohnlegacy1.org to check it.
The site needs web hosting as well as the domain name.

ADD PHONE AND EMAIL BEFORE LAUNCH
Open assets/js/main.js in a text editor and search for: const CONTACT
Type the details between the quotes, for example:
const CONTACT = { phone: "555-555-0100", email: "name@example.com", area: "" };
Until this is done, the site shows "to be added" and requests cannot reach Broderick.
The form does not send by itself. It prepares a message that the visitor emails or copies.

CHANGE PRICES
Search assets/js/main.js for: const PLANS

SMARTCREDIT LINK
Search index.html for: PID=89628
