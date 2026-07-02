YADU KRISHNA PK — CV WEBSITE
==============================

FILES:
  index.html   -> Login page
  cv.html      -> CV page (protected)
  style.css    -> Design
  script.js    -> Login logic
  photo.jpg    -> Profile photo

LOGIN:
  Username: yadukrishna
  Password: yadu2003

  (Ningalkk vere username/password vekkanam enkil, script.js file thurannu
   VALID_USERNAME, VALID_PASSWORD ennee variables edit cheyyuka.)

--------------------------------------------------
KALI LINUX-IL RUN CHEYYAN (STEPS):
--------------------------------------------------

1. Ee "cv-site" folder muzhuvan Kali Linux system-il oru sthalathekk copy
   cheyyuka. USB / file transfer / scp — enthu vazhi vendel aavam.

   Example (terminal):
     cd ~/Desktop
     mkdir cv-site
     # ee 5 files ("index.html, cv.html, style.css, script.js, photo.jpg")
     # ee folder-il vekkuka

2. Terminal thurannu ee folder-il ninnu oru local server run cheyyuka:

     cd ~/Desktop/cv-site
     python3 -m http.server 8000

3. Browser (Firefox, undallo Kali-il already) thurannu ee URL type cheyyuka:

     http://localhost:8000

4. Login page varum. Username: yadukrishna | Password: yadu2003 kodukkuka.
   Enter Register button click cheythal CV page varum.

5. Server nirthanam enkil terminal-il Ctrl+C aduthu.

--------------------------------------------------
NOTE (SECURITY):
--------------------------------------------------
Ee login system JavaScript vech client-side aayi undakiyathu aan.
Athayathu — browser-inte "view source" / developer tools use cheythal
password kaanan pattum. Basic protection maathrame kodukkoo, idu oru
"real" secure login alla (server/backend illathathu kond).

Real security venamenkil (ex: PHP/Node backend + database), ath separate
aayi undakkendi varum — athu venel parayaam.
