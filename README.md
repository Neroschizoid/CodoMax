# Certificate Verification Demo

A frontend-only React + Vite certificate lookup demo.

## Run locally
1. Install Node.js (LTS).
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

## Deploy to Vercel
1. Create a GitHub repository and upload these project files.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel should detect Vite automatically.
4. Use build command `npm run build` and output directory `dist`.
5. Deploy.

## QR code
After deployment, open the deployed website and select **Show QR code for this page**.
The QR is generated in the browser from the current page URL, so it points to your live Vercel deployment.

## Edit the directory
Open `src/main.jsx` and edit `CERTIFICATE_DIRECTORY`. The Verify button performs a case-insensitive exact ID lookup in this JavaScript array. There is no backend or database.

## Important
This is a clearly labeled independent demo, not an official Codomax service. Do not present its local lookup result as proof of real-world certificate authenticity.
