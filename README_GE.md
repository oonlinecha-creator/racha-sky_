# Racha Sky — Android APK-ის აწყობა

ეს საცავი შეიცავს Racha Sky-ის ვებ-აპს და GitHub Actions-ის კონფიგურაციას, რომელიც Android APK-ს ავტომატურად აწყობს.

## როგორ მიიღო APK
1. GitHub-ზე შექმენი ახალი Public ან Private repository სახელით `racha-sky`.
2. გახსენი repository → **Add file** → **Upload files**.
3. ZIP-ის გახსნის შემდეგ ატვირთე ამ საქაღალდის მთელი შიგთავსი (მათ შორის დამალული `.github` საქაღალდე).
4. დააჭირე **Commit changes**.
5. გახსენი ზედა მენიუში **Actions** და აირჩიე `Build Racha Sky APK`.
6. დაელოდე მწვანე დასრულებას. გახსენი დასრულებული workflow run, ჩამოდი **Artifacts**-მდე და ჩამოტვირთე `Racha-Sky-APK`.
7. ZIP-ის გახსნის შემდეგ ტელეფონში დააინსტალირე `app-debug.apk`. Android-მა შეიძლება მოგთხოვოს ამ წყაროდან ინსტალაციის ნებართვა.

შენიშვნა: ეს workflow ქმნის სატესტო/debug APK-ს. აპლიკაცია ჯერ არ არის Google Play-ზე გამოქვეყნებული და ეს არ არის Play Store-ის ხელმოწერილი release build.
