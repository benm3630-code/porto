import React, { useState, useEffect } from 'react';
import { Calendar, Users, FileText, DollarSign, BarChart3, Settings, LogOut, Search, Plus, Download, Filter, Clock, Phone, Mail, MapPin, Edit, Trash2, Eye, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export default function ClinicAdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [patients, setPatients] = useState([
    { id: 1, name: 'أحمد محمد علي', phone: '0555-123456', email: 'ahmed@example.com', lastVisit: '2024-05-10', status: 'active', medicalRecord: 'سكري - ضغط دم' },
    { id: 2, name: 'فاطمة حسن', phone: '0555-234567', email: 'fatima@example.com', lastVisit: '2024-05-12', status: 'active', medicalRecord: 'حساسية' },
    { id: 3, name: 'محمود عبدالله', phone: '0555-345678', email: 'mahmoud@example.com', lastVisit: '2024-04-28', status: 'inactive', medicalRecord: 'لا يوجد' },
  ]);

  const [appointments, setAppointments] = useState([
    { id: 1, patientName: 'أحمد محمد علي', date: '2024-05-16', time: '09:00', type: 'كشف عام', status: 'confirmed' },
    { id: 2, patientName: 'فاطمة حسن', date: '2024-05-16', time: '10:30', type: 'متابعة', status: 'pending' },
    { id: 3, patientName: 'سارة إبراهيم', date: '2024-05-16', time: '14:00', type: 'استشارة', status: 'confirmed' },
    { id: 4, patientName: 'محمود عبدالله', date: '2024-05-17', time: '11:00', type: 'كشف عام', status: 'cancelled' },
  ]);

  const [invoices, setInvoices] = useState([
    { id: 1, patientName: 'أحمد محمد علي', amount: 500, date: '2024-05-10', status: 'paid', service: 'كشف عام + تحليل' },
    { id: 2, patientName: 'فاطمة حسن', amount: 350, date: '2024-05-12', status: 'paid', service: 'استشارة' },
    { id: 3, patientName: 'محمود عبدالله', amount: 600, date: '2024-04-28', status: 'pending', service: 'كشف متخصص' },
  ]);

  const stats = {
    totalPatients: 156,
    todayAppointments: 8,
    monthlyRevenue: 45600,
    pendingPayments: 3200
  };

  const renderDashboard = () => (
    <div className="dashboard-content">
      <h2 className="section-title">لوحة التحكم الرئيسية</h2>
      
      <div className="stats-grid">
        <div className="stat-card patients">
          <div className="stat-icon">
            <Users size={28} />
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.totalPatients}</div>
            <div className="stat-label">إجمالي المرضى</div>
          </div>
        </div>

        <div className="stat-card appointments">
          <div className="stat-icon">
            <Calendar size={28} />
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.todayAppointments}</div>
            <div className="stat-label">مواعيد اليوم</div>
          </div>
        </div>

        <div className="stat-card revenue">
          <div className="stat-icon">
            <DollarSign size={28} />
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.monthlyRevenue.toLocaleString()} د.ج</div>
            <div className="stat-label">إيرادات الشهر</div>
          </div>
        </div>

        <div className="stat-card pending">
          <div className="stat-icon">
            <AlertCircle size={28} />
          </div>
          <div className="stat-info">
            <div className="stat-value">{stats.pendingPayments.toLocaleString()} د.ج</div>
            <div className="stat-label">مدفوعات معلقة</div>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h3>الزيارات الأسبوعية</h3>
          <div className="simple-chart">
            {['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map((day, i) => (
              <div key={i} className="chart-bar-container">
                <div className="chart-bar" style={{ height: `${[65, 80, 75, 90, 70, 60, 40][i]}%` }}></div>
                <div className="chart-label">{day}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <h3>توزيع الخدمات</h3>
          <div className="services-breakdown">
            <div className="service-item">
              <div className="service-bar" style={{ width: '70%', backgroundColor: 'var(--primary)' }}></div>
              <span>كشف عام (70%)</span>
            </div>
            <div className="service-item">
              <div className="service-bar" style={{ width: '20%', backgroundColor: 'var(--success)' }}></div>
              <span>استشارة (20%)</span>
            </div>
            <div className="service-item">
              <div className="service-bar" style={{ width: '10%', backgroundColor: 'var(--warning)' }}></div>
              <span>متابعة (10%)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>المواعيد القادمة</h3>
        <div className="appointments-list">
          {appointments.filter(a => a.status !== 'cancelled').slice(0, 3).map(apt => (
            <div key={apt.id} className="appointment-item">
              <div className="appointment-time">
                <Clock size={18} />
                <span>{apt.time}</span>
              </div>
              <div className="appointment-details">
                <div className="appointment-patient">{apt.patientName}</div>
                <div className="appointment-type">{apt.type}</div>
              </div>
              <div className={`status-badge ${apt.status}`}>
                {apt.status === 'confirmed' ? 'مؤكد' : 'قيد الانتظار'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPatients = () => (
    <div className="patients-content">
      <div className="content-header">
        <h2 className="section-title">إدارة المرضى</h2>
        <div className="header-actions">
          <div className="search-box">
            <Search size={18} />
            <input type="text" placeholder="بحث عن مريض..." />
          </div>
          <button className="btn-primary">
            <Plus size={18} />
            مريض جديد
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>الاسم</th>
              <th>الهاتف</th>
              <th>البريد الإلكتروني</th>
              <th>آخر زيارة</th>
              <th>الملف الطبي</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(patient => (
              <tr key={patient.id}>
                <td className="patient-name">{patient.name}</td>
                <td>{patient.phone}</td>
                <td>{patient.email}</td>
                <td>{patient.lastVisit}</td>
                <td className="medical-record">{patient.medicalRecord}</td>
                <td>
                  <span className={`status-badge ${patient.status}`}>
                    {patient.status === 'active' ? 'نشط' : 'غير نشط'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-icon" title="عرض"><Eye size={16} /></button>
                    <button className="btn-icon" title="تعديل"><Edit size={16} /></button>
                    <button className="btn-icon danger" title="حذف"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderAppointments = () => (
    <div className="appointments-content">
      <div className="content-header">
        <h2 className="section-title">إدارة المواعيد</h2>
        <div className="header-actions">
          <button className="btn-secondary">
            <Filter size={18} />
            تصفية
          </button>
          <button className="btn-primary">
            <Plus size={18} />
            موعد جديد
          </button>
        </div>
      </div>

      <div className="appointments-grid">
        {appointments.map(apt => (
          <div key={apt.id} className={`appointment-card ${apt.status}`}>
            <div className="appointment-header">
              <div className="appointment-date">
                <Calendar size={20} />
                <span>{apt.date}</span>
              </div>
              <div className={`status-badge ${apt.status}`}>
                {apt.status === 'confirmed' ? 'مؤكد' : apt.status === 'pending' ? 'قيد الانتظار' : 'ملغي'}
              </div>
            </div>
            <div className="appointment-body">
              <h4>{apt.patientName}</h4>
              <div className="appointment-info">
                <div className="info-item">
                  <Clock size={16} />
                  <span>{apt.time}</span>
                </div>
                <div className="info-item">
                  <FileText size={16} />
                  <span>{apt.type}</span>
                </div>
              </div>
            </div>
            <div className="appointment-actions">
              {apt.status === 'pending' && (
                <>
                  <button className="btn-small success">تأكيد</button>
                  <button className="btn-small danger">إلغاء</button>
                </>
              )}
              {apt.status === 'confirmed' && (
                <button className="btn-small">عرض التفاصيل</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderInvoices = () => (
    <div className="invoices-content">
      <div className="content-header">
        <h2 className="section-title">الفواتير والمدفوعات</h2>
        <div className="header-actions">
          <button className="btn-secondary">
            <Download size={18} />
            تصدير
          </button>
          <button className="btn-primary">
            <Plus size={18} />
            فاتورة جديدة
          </button>
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>رقم الفاتورة</th>
              <th>اسم المريض</th>
              <th>الخدمة</th>
              <th>المبلغ</th>
              <th>التاريخ</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(invoice => (
              <tr key={invoice.id}>
                <td className="invoice-id">#{invoice.id.toString().padStart(4, '0')}</td>
                <td>{invoice.patientName}</td>
                <td>{invoice.service}</td>
                <td className="amount">{invoice.amount} د.ج</td>
                <td>{invoice.date}</td>
                <td>
                  <span className={`status-badge ${invoice.status}`}>
                    {invoice.status === 'paid' ? 'مدفوع' : 'معلق'}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-icon" title="عرض"><Eye size={16} /></button>
                    <button className="btn-icon" title="طباعة"><Download size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="reports-content">
      <h2 className="section-title">التقارير والإحصائيات</h2>
      
      <div className="reports-grid">
        <div className="report-card">
          <div className="report-icon">
            <BarChart3 size={32} />
          </div>
          <h3>تقرير الإيرادات الشهري</h3>
          <p>عرض تفصيلي للإيرادات والمصروفات</p>
          <button className="btn-secondary">إنشاء التقرير</button>
        </div>

        <div className="report-card">
          <div className="report-icon">
            <Users size={32} />
          </div>
          <h3>تقرير المرضى</h3>
          <p>إحصائيات المرضى الجدد والزيارات</p>
          <button className="btn-secondary">إنشاء التقرير</button>
        </div>

        <div className="report-card">
          <div className="report-icon">
            <Calendar size={32} />
          </div>
          <h3>تقرير المواعيد</h3>
          <p>تحليل المواعيد والحجوزات</p>
          <button className="btn-secondary">إنشاء التقرير</button>
        </div>

        <div className="report-card">
          <div className="report-icon">
            <FileText size={32} />
          </div>
          <h3>تقرير الخدمات</h3>
          <p>الخدمات الأكثر طلباً وأداءها</p>
          <button className="btn-secondary">إنشاء التقرير</button>
        </div>
      </div>

      <div className="statistics-section">
        <h3>إحصائيات سريعة</h3>
        <div className="quick-stats">
          <div className="quick-stat">
            <span className="stat-number">85%</span>
            <span className="stat-text">معدل الحضور</span>
          </div>
          <div className="quick-stat">
            <span className="stat-number">42</span>
            <span className="stat-text">مريض جديد هذا الشهر</span>
          </div>
          <div className="quick-stat">
            <span className="stat-number">95%</span>
            <span className="stat-text">رضا المرضى</span>
          </div>
          <div className="quick-stat">
            <span className="stat-number">28</span>
            <span className="stat-text">متوسط الزيارات اليومية</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="clinic-admin">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">⚕️</div>
            <h1>عيادتي</h1>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <BarChart3 size={20} />
            <span>لوحة التحكم</span>
          </button>

          <button 
            className={`nav-item ${activeTab === 'patients' ? 'active' : ''}`}
            onClick={() => setActiveTab('patients')}
          >
            <Users size={20} />
            <span>المرضى</span>
          </button>

          <button 
            className={`nav-item ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            <Calendar size={20} />
            <span>المواعيد</span>
          </button>

          <button 
            className={`nav-item ${activeTab === 'invoices' ? 'active' : ''}`}
            onClick={() => setActiveTab('invoices')}
          >
            <DollarSign size={20} />
            <span>الفواتير</span>
          </button>

          <button 
            className={`nav-item ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            <FileText size={20} />
            <span>التقارير</span>
          </button>

          <button className="nav-item">
            <Settings size={20} />
            <span>الإعدادات</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item logout">
            <LogOut size={20} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <div className="welcome-message">
            <h2>مرحباً، د. أحمد</h2>
            <p>الجمعة، 15 مايو 2026</p>
          </div>
          <div className="top-bar-actions">
            <button className="notification-btn">
              <div className="notification-badge">3</div>
              🔔
            </button>
            <div className="user-profile">
              <div className="avatar">د.أ</div>
            </div>
          </div>
        </header>

        <div className="content-area">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'patients' && renderPatients()}
          {activeTab === 'appointments' && renderAppointments()}
          {activeTab === 'invoices' && renderInvoices()}
          {activeTab === 'reports' && renderReports()}
        </div>
      </main>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .clinic-admin {
          display: flex;
          height: 100vh;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #f5f7fa;
          direction: rtl;
        }

        /* Sidebar Styles */
        .sidebar {
          width: 280px;
          background: linear-gradient(180deg, #1a2332 0%, #0d1419 100%);
          color: white;
          display: flex;
          flex-direction: column;
          box-shadow: 4px 0 20px rgba(0,0,0,0.1);
        }

        .sidebar-header {
          padding: 2rem 1.5rem;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .logo-icon {
          font-size: 2rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo h1 {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .sidebar-nav {
          flex: 1;
          padding: 1.5rem 0;
        }

        .nav-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          background: none;
          border: none;
          color: rgba(255,255,255,0.7);
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
          text-align: right;
        }

        .nav-item:hover {
          background: rgba(255,255,255,0.1);
          color: white;
        }

        .nav-item.active {
          background: linear-gradient(90deg, rgba(102,126,234,0.2) 0%, transparent 100%);
          color: white;
          border-right: 4px solid #667eea;
        }

        .sidebar-footer {
          padding: 1rem 0;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        .logout {
          color: #ff6b6b;
        }

        /* Main Content */
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .top-bar {
          background: white;
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }

        .welcome-message h2 {
          font-size: 1.5rem;
          color: #1a2332;
          margin-bottom: 0.25rem;
        }

        .welcome-message p {
          color: #718096;
          font-size: 0.9rem;
        }

        .top-bar-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .notification-btn {
          position: relative;
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .notification-btn:hover {
          transform: scale(1.1);
        }

        .notification-badge {
          position: absolute;
          top: -5px;
          left: -5px;
          background: #f56565;
          color: white;
          font-size: 0.7rem;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .avatar {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          cursor: pointer;
        }

        .content-area {
          flex: 1;
          overflow-y: auto;
          padding: 2rem;
        }

        /* Dashboard Styles */
        .section-title {
          font-size: 1.75rem;
          color: #1a2332;
          margin-bottom: 2rem;
          font-weight: 700;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stat-card {
          background: white;
          padding: 1.5rem;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0,0,0,0.1);
        }

        .stat-icon {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .stat-card.patients .stat-icon {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .stat-card.appointments .stat-icon {
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        }

        .stat-card.revenue .stat-icon {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        }

        .stat-card.pending .stat-icon {
          background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
        }

        .stat-value {
          font-size: 1.75rem;
          font-weight: 700;
          color: #1a2332;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #718096;
          margin-top: 0.25rem;
        }

        /* Charts Section */
        .charts-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .chart-card {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }

        .chart-card h3 {
          font-size: 1.25rem;
          color: #1a2332;
          margin-bottom: 1.5rem;
        }

        .simple-chart {
          display: flex;
          align-items: flex-end;
          gap: 1rem;
          height: 200px;
        }

        .chart-bar-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          height: 100%;
        }

        .chart-bar {
          width: 100%;
          background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
          border-radius: 8px 8px 0 0;
          transition: all 0.3s ease;
        }

        .chart-bar:hover {
          transform: scaleY(1.05);
          opacity: 0.8;
        }

        .chart-label {
          font-size: 0.75rem;
          color: #718096;
          text-align: center;
        }

        .services-breakdown {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .service-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .service-bar {
          height: 30px;
          border-radius: 8px;
          transition: width 0.5s ease;
        }

        .service-item span {
          font-size: 0.9rem;
          color: #4a5568;
          white-space: nowrap;
        }

        /* Recent Activity */
        .recent-activity {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }

        .recent-activity h3 {
          font-size: 1.25rem;
          color: #1a2332;
          margin-bottom: 1.5rem;
        }

        .appointments-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .appointment-item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1rem;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          transition: all 0.3s;
        }

        .appointment-item:hover {
          border-color: #667eea;
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.1);
        }

        .appointment-time {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #667eea;
          font-weight: 600;
          min-width: 100px;
        }

        .appointment-details {
          flex: 1;
        }

        .appointment-patient {
          font-weight: 600;
          color: #1a2332;
          margin-bottom: 0.25rem;
        }

        .appointment-type {
          font-size: 0.85rem;
          color: #718096;
        }

        /* Content Header */
        .content-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .header-actions {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: white;
          padding: 0.75rem 1rem;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
        }

        .search-box input {
          border: none;
          outline: none;
          font-size: 0.95rem;
          width: 250px;
        }

        /* Buttons */
        .btn-primary, .btn-secondary {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 12px;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .btn-secondary {
          background: white;
          color: #667eea;
          border: 2px solid #667eea;
        }

        .btn-secondary:hover {
          background: #667eea;
          color: white;
        }

        /* Table Styles */
        .table-container {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          overflow: hidden;
        }

        .data-table {
          width: 100%;
          border-collapse: collapse;
        }

        .data-table thead {
          background: #f7fafc;
        }

        .data-table th {
          padding: 1rem 1.5rem;
          text-align: right;
          font-weight: 600;
          color: #4a5568;
          font-size: 0.9rem;
          border-bottom: 2px solid #e2e8f0;
        }

        .data-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid #e2e8f0;
          color: #2d3748;
        }

        .data-table tbody tr:hover {
          background: #f7fafc;
        }

        .patient-name {
          font-weight: 600;
          color: #1a2332;
        }

        .medical-record {
          font-size: 0.85rem;
          color: #718096;
        }

        /* Status Badges */
        .status-badge {
          display: inline-block;
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .status-badge.active, .status-badge.confirmed, .status-badge.paid {
          background: #d4f4dd;
          color: #22543d;
        }

        .status-badge.inactive, .status-badge.cancelled {
          background: #fed7d7;
          color: #742a2a;
        }

        .status-badge.pending {
          background: #feebc8;
          color: #7c2d12;
        }

        /* Action Buttons */
        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .btn-icon {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 8px;
          transition: all 0.2s;
          color: #718096;
        }

        .btn-icon:hover {
          background: #f7fafc;
          color: #667eea;
        }

        .btn-icon.danger:hover {
          background: #fed7d7;
          color: #c53030;
        }

        /* Appointments Grid */
        .appointments-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        .appointment-card {
          background: white;
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          transition: all 0.3s;
        }

        .appointment-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0,0,0,0.1);
        }

        .appointment-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .appointment-date {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #667eea;
          font-weight: 600;
        }

        .appointment-body h4 {
          font-size: 1.1rem;
          color: #1a2332;
          margin-bottom: 1rem;
        }

        .appointment-info {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #718096;
          font-size: 0.9rem;
        }

        .appointment-actions {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #e2e8f0;
        }

        .btn-small {
          flex: 1;
          padding: 0.5rem;
          border: none;
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          background: #f7fafc;
          color: #4a5568;
        }

        .btn-small:hover {
          background: #667eea;
          color: white;
        }

        .btn-small.success {
          background: #d4f4dd;
          color: #22543d;
        }

        .btn-small.success:hover {
          background: #48bb78;
          color: white;
        }

        .btn-small.danger {
          background: #fed7d7;
          color: #742a2a;
        }

        .btn-small.danger:hover {
          background: #f56565;
          color: white;
        }

        /* Reports */
        .reports-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .report-card {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          text-align: center;
          transition: all 0.3s;
        }

        .report-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 30px rgba(0,0,0,0.1);
        }

        .report-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 1.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .report-card h3 {
          font-size: 1.1rem;
          color: #1a2332;
          margin-bottom: 0.75rem;
        }

        .report-card p {
          font-size: 0.9rem;
          color: #718096;
          margin-bottom: 1.5rem;
        }

        .statistics-section {
          background: white;
          padding: 2rem;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }

        .statistics-section h3 {
          font-size: 1.25rem;
          color: #1a2332;
          margin-bottom: 1.5rem;
        }

        .quick-stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
        }

        .quick-stat {
          text-align: center;
        }

        .stat-number {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.5rem;
        }

        .stat-text {
          display: block;
          font-size: 0.9rem;
          color: #718096;
        }

        /* Invoices */
        .invoice-id {
          font-family: monospace;
          font-weight: 600;
          color: #667eea;
        }

        .amount {
          font-weight: 700;
          color: #2d3748;
          font-size: 1.05rem;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .sidebar {
            width: 240px;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .sidebar {
            position: fixed;
            left: -280px;
            z-index: 1000;
            transition: left 0.3s;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .charts-section {
            grid-template-columns: 1fr;
          }

          .content-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .header-actions {
            width: 100%;
            flex-direction: column;
          }

          .search-box input {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
