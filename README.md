# Khittoktun Portal

This is a company portfolio and private shareholder portal built with a static HTML/CSS/JavaScript frontend, ASP.NET Core .NET APIs, ASP.NET Core Identity, Entity Framework Core, and PostgreSQL.

## Run locally

The project uses the installed .NET 9 SDK and a local PostgreSQL server. Create a database named `khittoktun`, then update the password in `appsettings.json` or set the connection string through an environment variable:

```powershell
$env:ConnectionStrings__DefaultConnection = "Host=localhost;Port=5432;Database=khittoktun;Username=postgres;Password=YourPostgresPassword"
```

From this folder:

```powershell
dotnet restore
dotnet run --launch-profile KhittoktunPortal
```

Open the HTTPS URL shown in the terminal.

The portal supports English and Myanmar. Use the `EN / မြန်မာ` language switcher in the header; your choice is saved in the browser.

Development admin login:

- Email: `admin@khittoktun.local`
- Password: `ChangeMe123!`

Change this password immediately. For a safer local password, set it before running:

```powershell
$env:KHITTOKTUN_ADMIN_PASSWORD = "YourStrongPasswordHere!"
dotnet run
```

The PostgreSQL database schema and starter data are created automatically when the application starts. The previous SQLite file in `App_Data` is not used by the application.

## Application behavior

- `/` and `/index.html` are the public static company portfolio.
- `/login` is the login page.
- `/AdminPortal` is the admin dashboard.
- `/change-password.html` handles password changes.
- `/api` contains the .NET JSON endpoints used by the frontend.
- The first release uses admin and super-admin accounts only.
- Admins can view records and member history, and export Excel files.
- Super-admins can add, edit, delete, and import financial records from CSV or Excel.
- Record updates and imports are stored in PostgreSQL.

## CSV import

Use the admin dashboard to upload a CSV with these columns:

```text
MemberCode,Name,Branch,FinancialYear,TotalAmount,UpdatedRevenueAmount,TotalRevenue,CalculatedPercentage
```

Existing users are updated. New users are created as shareholders when a temporary password is supplied. Each user can have one financial row per financial year, so new years preserve history.

## Before production

1. Replace the development admin password with `KHITTOKTUN_ADMIN_PASSWORD`.
2. Replace the public contact behavior in `wwwroot/index.html` with the company email or inquiry API.
3. For Hostinger KVM 1, follow [deploy/README.md](deploy/README.md) for PostgreSQL, systemd, Nginx, HTTPS, and firewall setup.
4. Add email delivery for invitations and password resets.
5. Enable MFA for administrators.
6. Review the financial data model and CSV validation rules before importing production data.

The active frontend is static HTML/CSS/JavaScript. The application does not map Razor Pages.
