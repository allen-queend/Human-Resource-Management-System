const router = require('express').Router();
const PDFDocument = require('pdfkit');
const Employee = require('../models/Employee');
const Attendance = require('../models/Attendance');
const Payroll = require('../models/Payroll');
const Leave = require('../models/Leave');
const { protect, allow } = require('../middleware/auth');

router.use(protect, allow('Administrator', 'HR Manager'));

const stream = (res, title) => {
  const doc = new PDFDocument({ margin: 40 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${title}.pdf"`);
  doc.pipe(res);
  doc.fontSize(18).text(title, { align: 'center' }).moveDown();
  return doc;
};

router.get('/employees.pdf', async (_req, res) => {
  const list = await Employee.find().populate('department');
  const doc = stream(res, 'Employees Report');
  list.forEach((e, i) => {
    doc.fontSize(11).text(
      `${i + 1}. ${e.fullName} | ${e.position || '-'} | ${e.department?.name || '-'} | ${e.email}`
    );
  });
  doc.end();
});

router.get('/attendance.pdf', async (_req, res) => {
  const list = await Attendance.find().populate('employee');
  const doc = stream(res, 'Attendance Report');
  list.forEach((a, i) => {
    doc.fontSize(11).text(
      `${i + 1}. ${a.employee?.fullName || '-'} | ${a.date} | ${a.status} | Late: ${a.late ? 'Yes' : 'No'}`
    );
  });
  doc.end();
});

router.get('/payroll.pdf', async (_req, res) => {
  const list = await Payroll.find().populate('employee');
  const doc = stream(res, 'Payroll Report');
  list.forEach((p, i) => {
    doc.fontSize(11).text(
      `${i + 1}. ${p.employee?.fullName || '-'} | ${p.month} | Net: ${p.net}`
    );
  });
  doc.end();
});

router.get('/leaves.pdf', async (_req, res) => {
  const list = await Leave.find().populate('employee');
  const doc = stream(res, 'Leaves Report');
  list.forEach((l, i) => {
    doc.fontSize(11).text(
      `${i + 1}. ${l.employee?.fullName || '-'} | ${l.type} | ${l.status} | ${l.from?.toDateString()} - ${l.to?.toDateString()}`
    );
  });
  doc.end();
});

module.exports = router;
