import React, { useState } from 'react';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, AlertCircle, MapPin } from 'lucide-react';

export default function PatientBooking() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    appointmentType: '',
    notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const appointmentTypes = [
    { id: 'general', name: 'كشف عام', duration: '30 دقيقة', price: '500 د.ج' },
    { id: 'consultation', name: 'استشارة', duration: '20 دقيقة', price: '350 د.ج' },
    { id: 'followup', name: 'متابعة', duration: '15 دقيقة', price: '250 د.ج' },
    { id: 'specialized', name: 'كشف متخصص', duration: '45 دقيقة', price: '700 د.ج' }
  ];

  const availableTimes = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const generateQRCode = () => {
    // في التطبيق الحقيقي، سيتم استخدام مكتبة لتوليد QR Code
    const bookingUrl = `https://clinic.example.com/book`;
    return bookingUrl;
  };

  if (submitted) {
    return (
      <div className="booking-page">
        <div className="success-container">
          <div className="success-animation">
            <CheckCircle size={80} />
          </div>
          <h1>تم حجز موعدك بنجاح!</h1>
          <div className="booking-details">
            <h2>تفاصيل الموعد</h2>
            <div className="detail-row">
              <User size={20} />
              <span>{formData.name}</span>
            </div>
            <div className="detail-row">
              <Calendar size={20} />
              <span>{formData.date}</span>
            </div>
            <div className="detail-row">
              <Clock size={20} />
              <span>{formData.time}</span>
            </div>
            <div className="detail-row">
              <FileText size={20} />
              <span>{appointmentTypes.find(t => t.id === formData.appointmentType)?.name}</span>
            </div>
          </div>
          <div className="confirmation-message">
            <AlertCircle size={20} />
            <p>سيتم إرسال رسالة تأكيد على رقم الهاتف والبريد الإلكتروني</p>
          </div>
          <button className="btn-primary" onClick={() => {
            setSubmitted(false);
            setStep(1);
            setFormData({
              name: '', phone: '', email: '', date: '', time: '', appointmentType: '', notes: ''
            });
          }}>
            حجز موعد آخر
          </button>
        </div>

        <style>{`
          .booking-page {
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            direction: rtl;
          }

          .success-container {
            background: white;
            border-radius: 24px;
            padding: 3rem;
            max-width: 500px;
            width: 100%;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: slideUp 0.5s ease-out;
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .success-animation {
            color: #48bb78;
            margin-bottom: 1.5rem;
            animation: scaleIn 0.5s ease-out 0.2s backwards;
          }

          @keyframes scaleIn {
            from {
              transform: scale(0);
            }
            to {
              transform: scale(1);
            }
          }

          .success-container h1 {
            font-size: 2rem;
            color: #1a2332;
            margin-bottom: 2rem;
            font-weight: 700;
          }

          .booking-details {
            background: #f7fafc;
            border-radius: 16px;
            padding: 2rem;
            margin-bottom: 1.5rem;
            text-align: right;
          }

          .booking-details h2 {
            font-size: 1.25rem;
            color: #2d3748;
            margin-bottom: 1.5rem;
            text-align: center;
          }

          .detail-row {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 0.75rem 0;
            color: #4a5568;
            font-size: 1.05rem;
          }

          .detail-row:not(:last-child) {
            border-bottom: 1px solid #e2e8f0;
          }

          .confirmation-message {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            background: #fef3c7;
            padding: 1rem;
            border-radius: 12px;
            margin-bottom: 2rem;
            color: #92400e;
            font-size: 0.95rem;
          }

          .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            padding: 1rem 2.5rem;
            border-radius: 12px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            width: 100%;
          }

          .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="clinic-header">
          <div className="clinic-logo">⚕️</div>
          <h1>عيادتي الطبية</h1>
          <p>احجز موعدك بسهولة</p>
        </div>

        <div className="progress-bar">
          <div className={`progress-step ${step >= 1 ? 'active' : ''}`}>
            <div className="step-number">1</div>
            <span>المعلومات الشخصية</span>
          </div>
          <div className={`progress-step ${step >= 2 ? 'active' : ''}`}>
            <div className="step-number">2</div>
            <span>نوع الموعد</span>
          </div>
          <div className={`progress-step ${step >= 3 ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <span>التاريخ والوقت</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          {step === 1 && (
            <div className="form-step">
              <h2>معلوماتك الشخصية</h2>
              
              <div className="input-group">
                <label>
                  <User size={18} />
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="أدخل اسمك الكامل"
                  required
                />
              </div>

              <div className="input-group">
                <label>
                  <Phone size={18} />
                  رقم الهاتف
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="0555-123456"
                  required
                />
              </div>

              <div className="input-group">
                <label>
                  <Mail size={18} />
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="example@email.com"
                  required
                />
              </div>

              <button
                type="button"
                className="btn-primary"
                onClick={() => setStep(2)}
                disabled={!formData.name || !formData.phone || !formData.email}
              >
                التالي
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="form-step">
              <h2>اختر نوع الموعد</h2>
              
              <div className="appointment-types">
                {appointmentTypes.map(type => (
                  <div
                    key={type.id}
                    className={`appointment-type-card ${formData.appointmentType === type.id ? 'selected' : ''}`}
                    onClick={() => setFormData(prev => ({ ...prev, appointmentType: type.id }))}
                  >
                    <h3>{type.name}</h3>
                    <div className="type-details">
                      <div className="detail">
                        <Clock size={16} />
                        <span>{type.duration}</span>
                      </div>
                      <div className="price">{type.price}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="input-group">
                <label>
                  <FileText size={18} />
                  ملاحظات (اختياري)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="أي معلومات إضافية تود إخبارنا بها..."
                  rows="3"
                ></textarea>
              </div>

              <div className="button-group">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setStep(1)}
                >
                  السابق
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setStep(3)}
                  disabled={!formData.appointmentType}
                >
                  التالي
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="form-step">
              <h2>اختر التاريخ والوقت</h2>
              
              <div className="input-group">
                <label>
                  <Calendar size={18} />
                  التاريخ
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="input-group">
                <label>
                  <Clock size={18} />
                  الوقت المتاح
                </label>
                <div className="time-slots">
                  {availableTimes.map(time => (
                    <button
                      key={time}
                      type="button"
                      className={`time-slot ${formData.time === time ? 'selected' : ''}`}
                      onClick={() => setFormData(prev => ({ ...prev, time }))}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div className="button-group">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setStep(2)}
                >
                  السابق
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={!formData.date || !formData.time}
                >
                  تأكيد الحجز
                </button>
              </div>
            </div>
          )}
        </form>

        <div className="clinic-info">
          <div className="info-item">
            <MapPin size={18} />
            <span>شارع الاستقلال، وهران، الجزائر</span>
          </div>
          <div className="info-item">
            <Phone size={18} />
            <span>041-234567</span>
          </div>
        </div>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .booking-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          direction: rtl;
        }

        .booking-container {
          background: white;
          border-radius: 24px;
          padding: 2.5rem;
          max-width: 600px;
          width: 100%;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          animation: fadeIn 0.5s ease-out;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .clinic-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .clinic-logo {
          font-size: 4rem;
          margin-bottom: 1rem;
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .clinic-header h1 {
          font-size: 2rem;
          color: #1a2332;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .clinic-header p {
          color: #718096;
          font-size: 1.1rem;
        }

        /* Progress Bar */
        .progress-bar {
          display: flex;
          justify-content: space-between;
          margin-bottom: 2.5rem;
          position: relative;
        }

        .progress-bar::before {
          content: '';
          position: absolute;
          top: 20px;
          right: 15%;
          left: 15%;
          height: 2px;
          background: #e2e8f0;
          z-index: 0;
        }

        .progress-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          flex: 1;
          position: relative;
          z-index: 1;
        }

        .step-number {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #e2e8f0;
          color: #a0aec0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          transition: all 0.3s;
        }

        .progress-step.active .step-number {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          transform: scale(1.1);
        }

        .progress-step span {
          font-size: 0.85rem;
          color: #a0aec0;
          text-align: center;
        }

        .progress-step.active span {
          color: #667eea;
          font-weight: 600;
        }

        /* Form Styles */
        .booking-form {
          margin-bottom: 2rem;
        }

        .form-step {
          animation: slideIn 0.4s ease-out;
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .form-step h2 {
          font-size: 1.5rem;
          color: #1a2332;
          margin-bottom: 1.5rem;
          font-weight: 700;
        }

        .input-group {
          margin-bottom: 1.5rem;
        }

        .input-group label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        .input-group input,
        .input-group textarea {
          width: 100%;
          padding: 0.875rem 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s;
          font-family: inherit;
        }

        .input-group input:focus,
        .input-group textarea:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        /* Appointment Types */
        .appointment-types {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .appointment-type-card {
          padding: 1.25rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s;
        }

        .appointment-type-card:hover {
          border-color: #667eea;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
        }

        .appointment-type-card.selected {
          border-color: #667eea;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
        }

        .appointment-type-card h3 {
          font-size: 1.1rem;
          color: #1a2332;
          margin-bottom: 0.75rem;
        }

        .type-details {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .detail {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: #718096;
          font-size: 0.85rem;
        }

        .price {
          font-weight: 700;
          color: #667eea;
          font-size: 1.1rem;
        }

        /* Time Slots */
        .time-slots {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
          gap: 0.75rem;
        }

        .time-slot {
          padding: 0.75rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.2s;
        }

        .time-slot:hover {
          border-color: #667eea;
          background: #f7fafc;
        }

        .time-slot.selected {
          border-color: #667eea;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        /* Buttons */
        .btn-primary,
        .btn-secondary {
          padding: 1rem 2rem;
          border: none;
          border-radius: 12px;
          font-size: 1.05rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          width: 100%;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.4);
        }

        .btn-primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .btn-secondary {
          background: white;
          color: #667eea;
          border: 2px solid #667eea;
        }

        .btn-secondary:hover {
          background: #f7fafc;
        }

        .button-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        /* Clinic Info */
        .clinic-info {
          padding-top: 1.5rem;
          border-top: 2px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #718096;
          font-size: 0.95rem;
        }

        /* Responsive */
        @media (max-width: 640px) {
          .booking-container {
            padding: 1.5rem;
          }

          .clinic-header h1 {
            font-size: 1.5rem;
          }

          .progress-step span {
            font-size: 0.7rem;
          }

          .appointment-types {
            grid-template-columns: 1fr;
          }

          .time-slots {
            grid-template-columns: repeat(3, 1fr);
          }

          .button-group {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
