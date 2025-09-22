import { CarbonCredit } from '../types';

export const generateCertificate = (credit: CarbonCredit): void => {
  const timestamp = new Date().toISOString();
  
  const certificateHTML = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Carbon Credit Retirement Certificate</title>
      <style>
        body {
          font-family: 'Arial', sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 800px;
          margin: 0 auto;
          padding: 40px 20px;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        }
        .certificate {
          background: white;
          border-radius: 15px;
          padding: 60px 40px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          border: 3px solid #10B981;
          position: relative;
          overflow: hidden;
        }
        .certificate::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent, rgba(16, 185, 129, 0.05), transparent);
          transform: rotate(45deg);
        }
        .header {
          text-align: center;
          margin-bottom: 40px;
          position: relative;
          z-index: 1;
        }
        .title {
          color: #10B981;
          font-size: 2.5em;
          font-weight: bold;
          margin-bottom: 10px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
        }
        .subtitle {
          color: #6B7280;
          font-size: 1.2em;
          margin-bottom: 30px;
        }
        .content {
          background: #F9FAFB;
          border-radius: 10px;
          padding: 30px;
          margin: 30px 0;
          border-left: 5px solid #10B981;
          position: relative;
          z-index: 1;
        }
        .field {
          margin-bottom: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #E5E7EB;
          padding-bottom: 15px;
        }
        .field:last-child {
          border-bottom: none;
          margin-bottom: 0;
        }
        .label {
          font-weight: bold;
          color: #374151;
          flex: 1;
        }
        .value {
          flex: 2;
          text-align: right;
          color: #10B981;
          font-weight: 600;
        }
        .status-badge {
          display: inline-block;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9em;
          font-weight: bold;
        }
        .status-active {
          background: #10B981;
          color: white;
        }
        .status-retired {
          background: #6B7280;
          color: white;
        }
        .footer {
          text-align: center;
          margin-top: 40px;
          color: #6B7280;
          font-size: 0.9em;
          position: relative;
          z-index: 1;
        }
        .watermark {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(-45deg);
          font-size: 6em;
          color: rgba(16, 185, 129, 0.05);
          font-weight: bold;
          pointer-events: none;
          z-index: 0;
        }
        @media print {
          body {
            background: white;
          }
          .certificate {
            box-shadow: none;
            border: 2px solid #10B981;
          }
        }
      </style>
    </head>
    <body>
      <div class="certificate">
        <div class="watermark">VERIFIED</div>
        
        <div class="header">
          <h1 class="title">🌱 CARBON CREDIT</h1>
          <h2 class="title">RETIREMENT CERTIFICATE</h2>
          <p class="subtitle">Official Verification Document</p>
        </div>

        <div class="content">
          <div class="field">
            <span class="label">UNIC ID:</span>
            <span class="value">${credit.unic_id}</span>
          </div>
          <div class="field">
            <span class="label">Project Name:</span>
            <span class="value">${credit.project_name}</span>
          </div>
          <div class="field">
            <span class="label">Vintage Year:</span>
            <span class="value">${credit.vintage}</span>
          </div>
          <div class="field">
            <span class="label">Status:</span>
            <span class="value">
              <span class="status-badge status-${credit.status.toLowerCase()}">${credit.status.toUpperCase()}</span>
            </span>
          </div>
          <div class="field">
            <span class="label">Certificate Generated:</span>
            <span class="value">${new Date(timestamp).toLocaleString()}</span>
          </div>
        </div>

        <div class="footer">
          <p><strong>This certificate verifies the carbon credit details above.</strong></p>
          <p>Generated on ${new Date(timestamp).toLocaleDateString()} | Document ID: ${credit.unic_id}-CERT</p>
          <br>
          <p style="font-size: 0.8em; color: #9CA3AF;">
            This is an electronically generated certificate. No signature is required.
          </p>
        </div>
      </div>

      <script>
        window.addEventListener('load', function() {
          window.print();
        });
      </script>
    </body>
    </html>
  `;

  const blob = new Blob([certificateHTML], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `${credit.unic_id}-certificate.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);

  const newWindow = window.open();
  if (newWindow) {
    newWindow.document.write(certificateHTML);
    newWindow.document.close();
  }
};