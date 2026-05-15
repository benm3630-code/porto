import React, { useState, useEffect } from 'react';
import { Download, Printer, Copy, Check } from 'lucide-react';

export default function QRCodeGenerator() {
  const [copied, setCopied] = useState(false);
  const bookingUrl = 'https://clinic.example.com/book';

  // QR Code SVG generator (simplified version)
  const generateQRCodeSVG = () => {
    // في التطبيق الحقيقي، استخدم مكتبة مثل qrcode.react أو qr-code-styling
    // هنا نستخدم placeholder بسيط
    return `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <!-- QR Code Pattern -->
        <rect fill="#000" x="0" y="0" width="200" height="200" rx="10"/>
        <rect fill="#fff" x="10" y="10" width="180" height="180" rx="5"/>
        
        <!-- Position markers (الزوايا الثلاث) -->
        <rect fill="#000" x="20" y="20" width="50" height="50" rx="5"/>
        <rect fill="#fff" x="30" y="30" width="30" height="30" rx="3"/>
        <rect fill="#000" x="35" y="35" width="20" height="20" rx="2"/>
        
        <rect fill="#000" x="130" y="20" width="50" height="50" rx="5"/>
        <rect fill="#fff" x="140" y="30" width="30" height="30" rx="3"/>
        <rect fill="#000" x="145" y="35" width="20" height="20" rx="2"/>
        
        <rect fill="#000" x="20" y="130" width="50" height="50" rx="5"/>
        <rect fill="#fff" x="30" y="140" width="30" height="30" rx="3"/>
        <rect fill="#000" x="35" y="145" width="20" height="20" rx="2"/>
        
        <!-- Data pattern (نمط البيانات) -->
        ${generateDataPattern()}
        
        <!-- Center logo area -->
        <circle fill="#667eea" cx="100" cy="100" r="25"/>
        <text x="100" y="110" font-size="30" fill="#fff" text-anchor="middle">⚕️</text>
      </svg>
    `;
  };

  const generateDataPattern = () => {
    let pattern = '';
    const positions = [
      // صفوف وأعمدة عشوائية لتشكيل نمط QR Code
      [80,20], [90,20], [100,20], [110,20], [120,20],
      [20,80], [30,80], [40,80], [50,80], [60,80],
      [80,80], [90,80], [110,80], [120,80],
      [20,90], [40,90], [60,90], [130,90], [150,90], [170,90],
      [20,100], [30,100], [50,100], [130,100], [160,100],
      [20,110], [50,110], [60,110], [130,110], [140,110], [170,110],
      [80,120], [100,120], [110,120], [120,120],
      [20,130], [30,130], [40,130], [50,130], [60,130],
      [80,130], [90,130], [100,130], [110,130], [120,130],
      [20,140], [40,140], [60,140], [80,140], [100,140], [120,140],
      [20,150], [30,150], [50,150], [80,150], [90,150], [110,150], [120,150],
      [20,160], [40,160], [60,160], [80,160], [100,160], [120,160],
      [20,170], [30,170], [40,170], [50,170], [60,170], [80,170], [90,170], [100,170], [110,170], [120,170],
      [130,130], [140,130], [150,130], [160,130], [170,130],
      [130,140], [150,140], [170,140],
      [130,150], [140,150], [160,150],
      [130,160], [150,160], [160,160], [170,160],
      [130,170], [140,170], [150,170], [160,170], [170,170],
    ];
    
    positions.forEach(([x, y]) => {
      pattern += `<rect fill="#000" x="${x}" y="${y}" width="8" height="8" rx="1"/>`;
    });
    
    return pattern;
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(bookingUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const svg = document.querySelector('.qr-display svg');
    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'clinic-qr-code.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="qr-generator">
      <div className="container">
        <div className="header no-print">
          <h1>مولد كود QR للعيادة</h1>
          <p>يمكن للمرضى مسح هذا الكود لحجز موعد</p>
        </div>

        <div className="qr-card">
          <div className="qr-header">
            <div className="clinic-logo">⚕️</div>
            <h2>عيادتي الطبية</h2>
            <p>احجز موعدك بسهولة</p>
          </div>

          <div className="qr-display" dangerouslySetInnerHTML={{ __html: generateQRCodeSVG() }} />

          <div className="qr-instructions">
            <h3>كيفية الاستخدام:</h3>
            <ol>
              <li>افتح تطبيق الكاميرا على هاتفك الذكي</li>
              <li>وجه الكاميرا نحو الكود</li>
              <li>انقر على الرابط الذي يظهر</li>
              <li>أكمل نموذج حجز الموعد</li>
            </ol>
          </div>

          <div className="url-display">
            <div className="url-text">{bookingUrl}</div>
            <button className="copy-btn no-print" onClick={handleCopyUrl}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'تم النسخ!' : 'نسخ'}
            </button>
          </div>
        </div>

        <div className="actions no-print">
          <button className="action-btn primary" onClick={handlePrint}>
            <Printer size={20} />
            طباعة
          </button>
          <button className="action-btn secondary" onClick={handleDownload}>
            <Download size={20} />
            تحميل كصورة
          </button>
        </div>

        <div className="info-cards no-print">
          <div className="info-card">
            <h3>💡 نصيحة للطباعة</h3>
            <p>اطبع الكود بحجم A4 وضعه في مكان واضح في العيادة (الاستقبال، غرفة الانتظار)</p>
          </div>
          <div className="info-card">
            <h3>📱 متوافق مع جميع الأجهزة</h3>
            <p>يعمل الكود مع أي هاتف ذكي حديث بدون الحاجة لتطبيقات إضافية</p>
          </div>
          <div className="info-card">
            <h3>🔒 آمن وموثوق</h3>
            <p>جميع البيانات مشفرة ومحمية وفقاً لمعايير الخصوصية الطبية</p>
          </div>
        </div>

        <div className="templates no-print">
          <h2>قوالب جاهزة للطباعة</h2>
          <div className="template-grid">
            <div className="template-item">
              <div className="template-preview">
                <div className="template-header">
                  <h4>عيادتي الطبية</h4>
                  <p>احجز موعدك</p>
                </div>
                <div className="template-qr" dangerouslySetInnerHTML={{ __html: generateQRCodeSVG() }} />
                <div className="template-footer">
                  <p>امسح الكود للحجز</p>
                </div>
              </div>
              <button className="template-btn">استخدام هذا القالب</button>
            </div>

            <div className="template-item">
              <div className="template-preview vertical">
                <div className="template-header">
                  <h4>احجز الآن</h4>
                </div>
                <div className="template-qr" dangerouslySetInnerHTML={{ __html: generateQRCodeSVG() }} />
                <div className="template-instructions">
                  <p>١. افتح الكاميرا</p>
                  <p>٢. امسح الكود</p>
                  <p>٣. احجز موعدك</p>
                </div>
              </div>
              <button className="template-btn">استخدام هذا القالب</button>
            </div>

            <div className="template-item">
              <div className="template-preview compact">
                <div className="compact-layout">
                  <div className="compact-qr" dangerouslySetInnerHTML={{ __html: generateQRCodeSVG() }} />
                  <div className="compact-text">
                    <h4>حجز سريع</h4>
                    <p>امسح للحجز</p>
                    <div className="compact-icon">⚕️</div>
                  </div>
                </div>
              </div>
              <button className="template-btn">استخدام هذا القالب</button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .qr-generator {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          direction: rtl;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .header {
          text-align: center;
          margin-bottom: 3rem;
          color: white;
        }

        .header h1 {
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .header p {
          font-size: 1.2rem;
          opacity: 0.9;
        }

        /* QR Card */
        .qr-card {
          background: white;
          border-radius: 24px;
          padding: 3rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          margin-bottom: 2rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .qr-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .clinic-logo {
          font-size: 4rem;
          margin-bottom: 1rem;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .qr-header h2 {
          font-size: 2rem;
          color: #1a2332;
          margin-bottom: 0.5rem;
        }

        .qr-header p {
          color: #718096;
          font-size: 1.1rem;
        }

        .qr-display {
          display: flex;
          justify-content: center;
          margin: 2rem 0;
          padding: 2rem;
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          border-radius: 20px;
        }

        .qr-display svg {
          width: 300px;
          height: 300px;
          filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.1));
        }

        .qr-instructions {
          background: #f7fafc;
          padding: 1.5rem;
          border-radius: 16px;
          margin-bottom: 1.5rem;
        }

        .qr-instructions h3 {
          color: #1a2332;
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }

        .qr-instructions ol {
          padding-right: 1.5rem;
          color: #4a5568;
        }

        .qr-instructions li {
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        .url-display {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: #f7fafc;
          padding: 1rem 1.5rem;
          border-radius: 12px;
          border: 2px dashed #667eea;
        }

        .url-text {
          flex: 1;
          font-family: monospace;
          color: #667eea;
          font-weight: 600;
          word-break: break-all;
        }

        .copy-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .copy-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        /* Actions */
        .actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 3rem;
        }

        .action-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 2rem;
          border: none;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .action-btn.primary {
          background: white;
          color: #667eea;
        }

        .action-btn.primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
        }

        .action-btn.secondary {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          border: 2px solid white;
        }

        .action-btn.secondary:hover {
          background: white;
          color: #667eea;
        }

        /* Info Cards */
        .info-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .info-card {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .info-card h3 {
          font-size: 1.3rem;
          color: #1a2332;
          margin-bottom: 1rem;
        }

        .info-card p {
          color: #718096;
          line-height: 1.6;
        }

        /* Templates */
        .templates {
          background: white;
          padding: 3rem;
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .templates h2 {
          text-align: center;
          font-size: 2rem;
          color: #1a2332;
          margin-bottom: 2rem;
        }

        .template-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .template-item {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .template-preview {
          border: 3px solid #e2e8f0;
          border-radius: 12px;
          padding: 1.5rem;
          background: white;
          aspect-ratio: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all 0.3s;
        }

        .template-preview:hover {
          border-color: #667eea;
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.2);
        }

        .template-preview.vertical {
          aspect-ratio: 0.7;
        }

        .template-preview.compact {
          aspect-ratio: 1.5;
        }

        .template-header {
          text-align: center;
        }

        .template-header h4 {
          font-size: 1.3rem;
          color: #1a2332;
          margin-bottom: 0.25rem;
        }

        .template-header p {
          color: #718096;
          font-size: 0.9rem;
        }

        .template-qr {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .template-qr svg {
          width: 100%;
          height: auto;
          max-width: 150px;
        }

        .template-footer {
          text-align: center;
          color: #718096;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .template-instructions {
          text-align: center;
          font-size: 0.85rem;
          color: #718096;
          line-height: 1.8;
        }

        .compact-layout {
          display: flex;
          gap: 1rem;
          align-items: center;
          height: 100%;
        }

        .compact-qr {
          flex: 1;
        }

        .compact-qr svg {
          width: 100%;
          height: auto;
        }

        .compact-text {
          flex: 1;
          text-align: center;
        }

        .compact-text h4 {
          font-size: 1.2rem;
          color: #1a2332;
          margin-bottom: 0.5rem;
        }

        .compact-text p {
          color: #718096;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .compact-icon {
          font-size: 2rem;
        }

        .template-btn {
          padding: 0.875rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .template-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        /* Print Styles */
        @media print {
          .no-print {
            display: none !important;
          }

          .qr-generator {
            background: white;
            padding: 0;
          }

          .qr-card {
            box-shadow: none;
            page-break-inside: avoid;
          }

          .qr-display svg {
            width: 400px;
            height: 400px;
          }
        }

        /* Responsive */
        @media (max-width: 768px) {
          .qr-generator {
            padding: 1rem;
          }

          .header h1 {
            font-size: 1.75rem;
          }

          .qr-card {
            padding: 2rem 1.5rem;
          }

          .qr-display svg {
            width: 250px;
            height: 250px;
          }

          .actions {
            flex-direction: column;
          }

          .info-cards {
            grid-template-columns: 1fr;
          }

          .template-grid {
            grid-template-columns: 1fr;
          }

          .url-display {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
}
