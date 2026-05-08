@echo off
echo STARTING DEEP CLEAN PUSH...
echo (This will reset your git history to make the upload small and fast)
echo (YOUR FILES WILL NOT BE DELETED)

echo 1. Removing old git metadata...
rmdir /s /q .git >nul 2>&1
if exist Backend\.git rmdir /s /q Backend\.git >nul 2>&1

echo 2. Re-initializing Git...
git init

echo 3. Adding remote...
git remote add origin https://github.com/tripathibibek/Ipl-Score-Prediction-System1.git

echo 4. Staging files (Large models will be ignored)...
git add .

echo 5. Creating clean initial commit...
git commit -m "Initial clean push"

echo 6. Pushing to GitHub (Force push to overwrite failed attempts)...
git push -u origin master -f
git push -u origin main -f

echo.
echo DONE! Check your GitHub page now:
echo https://github.com/tripathibibek/Ipl-Score-Prediction-System1

pause
