# Start both frontend and backend
Write-Host "🚀 Starting CampusGig Bengaluru..." -ForegroundColor Green

# Start backend in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; Write-Host '🔧 Backend API starting on port 5000...' -ForegroundColor Cyan; npm start"

# Wait a moment for backend to start
Start-Sleep -Seconds 3

# Start frontend in a new window  
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; Write-Host '🎨 Frontend starting on port 5173...' -ForegroundColor Magenta; npm run dev"

# Wait a moment
Start-Sleep -Seconds 2

Write-Host "`n✅ Both servers starting!" -ForegroundColor Green
Write-Host "📱 Frontend: http://localhost:5173" -ForegroundColor Yellow
Write-Host "🔧 Backend:  http://localhost:5000" -ForegroundColor Yellow
Write-Host "`nPress Ctrl+C in each window to stop the servers." -ForegroundColor Gray
