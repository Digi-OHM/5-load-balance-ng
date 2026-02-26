# Project Quick Info

## MySql Database

User connect database
| Username | Password |
|----------|----------|
| dev | 1234 |

Table 'user' default
| Username | Password |
|----------|----------|
| dev | 1234 |
| admin | admin |
| tester | test |

## CloudBeaver Community

```
src: http://{your-ip}:8978 or http://localhost:8978
```

| Username | Password   |
| -------- | ---------- |
| root     | !Sys@dmin1 |

## File Storage (MinIO)

```
src: http://{your-ip}:9001 or http://localhost:9001
```

| Username | Password |
| -------- | -------- |
| admin    | admin123 |

## Nginx Load Balancer

```
Angular: http://load-balance-dev.local:8080
Example API: http://load-balance-dev.local:8080/api/process/10
```

```
txt: Swagger UI
src: http://load-balance-dev.local:8080/api/swagger-ui/index.html
```

```
txt: ตรวจสอบว่า Nginx ยังทำงานอยู่หรือไม่
src: http://load-balance-dev.local:8080/health
```

```
txt: ตรวจสอบสถานะ backend API ทั้ง 2 UP หรือ DOWN
src: http://load-balance-dev.local:8080/lb-health
```

```
txt: ใช้ดู memory ของ shared dict ที่ Lua ใช้ใน load balancer
       - backend_status เก็บสถานะ backend
       - rr_counter ตัวนับ round-robin
src: http://load-balance-dev.local:8080/lb-mem
```

Sing in to access this site
| Username | Password |
|----------|----------|
| admin | 1234 |

## Backend API Instances

```
src: http://{your-ip}:8081/api/process/1
```

```
src: http://{your-ip}:8082/api/process/2
```

```
src: http://load-balance-dev.local:8080/api/process/3
```

## Angular SSR Instances

```
src: http://{your-ip}:4001
```

```
src: http://{your-ip}:4002
```

```
src: http://load-balance-dev.local:8080
```
