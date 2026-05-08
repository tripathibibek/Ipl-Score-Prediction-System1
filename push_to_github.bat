@echo off
echo FIXING BRANCH NAME AND PUSHING TO MAIN...

echo 1. Re-initializing for a clean main branch...
rmdir /s /q .git >nul 2>&1
git init

echo 2. Renaming branch to main...
git branch -m main

echo 3. Adding remote...
git remote add origin https://github.com/tripathibibek/Ipl-Score-Prediction-System1.git

echo 4. Staging files...
git add .

echo 5. Committing...
git commit -m "Complete project upload to main branch"

echo 6. Pushing to MAIN branch...
git push -u origin main -f

echo.
echo SUCCESS! Your files should now be visible on the main GitHub page.
echo https://github.com/tripathibibek/Ipl-Score-Prediction-System1

pause
