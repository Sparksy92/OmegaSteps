# ΩMEGA CODE: Operational Startup Guide

Follow these steps to bring the system back online after a restart or when running without the AI agent.

## 1. Prerequisites
Ensure **Podman Desktop** is running on your machine.

## 2. Launch the Application Layers
Open a terminal (PowerShell) and navigate to the project directory:
```powershell
cd C:\Users\Blair\Downloads\OmegaSteps
```

### Option A: Clean Rebuild & Start (Recommended)
This ensures all latest code changes are applied.
```powershell
podman stop omega-instance
podman rm omega-instance
podman build -t omega-code:v2 .
podman run -d -p 3001:3001 --name omega-instance omega-code:v2
```
*Tip: You can chain these with `&&` if your PowerShell version supports it.*

### Option B: Quick Resume (If container exists)
If you haven't changed code and just want to restart the existing container:
```powershell
podman start omega-instance
```

## 3. Establish the Neural Link (Cloudflare Tunnel)
This makes the site accessible at `omega.bsparks.site`.

Open a **second** terminal window and run:
```powershell
cloudflared tunnel --config C:\Users\Blair\.cloudflared\config.yml run wp-tunnel
```

## 4. Verification
- Access the platform: [http://omega.bsparks.site](http://omega.bsparks.site)
- Check container status: `podman ps`
