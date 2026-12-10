# 확인 도구가 띄운 헤드리스 Edge만 끔 (프로필 폴더 이름에 umpire-edge 가 들어간 것). 사용자가 쓰는 Edge는 건드리지 않음
Get-CimInstance Win32_Process -Filter "Name='msedge.exe'" | Where-Object { $_.CommandLine -like '*umpire-edge*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
