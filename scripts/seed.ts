import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'
import dbConnect from '@/lib/db'
import User from '@/models/User'
import ClassModel from '@/models/Class'
import Student from '@/models/Student'
import Teacher from '@/models/Teacher'
import Subject from '@/models/Subject'
import Attendance from '@/models/Attendance'
import Grade from '@/models/Grade'

async function seed() {
  await dbConnect()

  const adminEmail = process.env.ADMIN_EMAIL || 'admin@sekolah.sch.id'
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'

  // Buat akun admin
  const existingAdmin = await User.findOne({ email: adminEmail })
  if (!existingAdmin) {
    const hashed = await bcrypt.hash(adminPassword, 10)
    await User.create({
      name: 'Administrator',
      email: adminEmail,
      password: hashed,
      role: 'admin',
    })
    console.log('✅ Admin created:', adminEmail)
  } else {
    console.log('⚠️  Admin already exists:', adminEmail)
  }

  // Mata pelajaran contoh
  const subjects = await Subject.insertMany([
    { name: 'Matematika', code: 'MAT' },
    { name: 'Bahasa Indonesia', code: 'BIN' },
    { name: 'IPA', code: 'IPA' },
    { name: 'IPS', code: 'IPS' },
    { name: 'Bahasa Inggris', code: 'BING' },
  ], { ordered: false }).catch(() => Subject.find())

  // Kelas contoh
  const classes = await ClassModel.insertMany([
    { name: 'X-1', level: '10', homeroomTeacherId: undefined as any, academicYear: '2026/2027' },
    { name: 'X-2', level: '10', homeroomTeacherId: undefined as any, academicYear: '2026/2027' },
    { name: 'XI-1', level: '11', homeroomTeacherId: undefined as any, academicYear: '2026/2027' },
    { name: 'XI-2', level: '11', homeroomTeacherId: undefined as any, academicYear: '2026/2027' },
    { name: 'XII-1', level: '12', homeroomTeacherId: undefined as any, academicYear: '2026/2027' },
  ], { ordered: false }).catch(() => ClassModel.find())

  // Guru contoh
  const teachers = await Teacher.insertMany([
    { nip: '19800101001', name: 'Budi Santoso, S.Pd', subjectIds: [subjects[0]._id], classId: classes[0]._id, phone: '08123456789', email: 'budi@sekolah.sch.id', isActive: true },
    { nip: '19800101002', name: 'Siti Rahayu, S.Pd', subjectIds: [subjects[1]._id], classId: classes[1]._id, phone: '08123456790', email: 'siti@sekolah.sch.id', isActive: true },
    { nip: '19800101003', name: 'Ahmad Hidayat, S.Pd', subjectIds: [subjects[2]._id], classId: classes[2]._id, phone: '08123456791', email: 'ahmad@sekolah.sch.id', isActive: true },
  ], { ordered: false }).catch(() => Teacher.find())

  // Siswa contoh
  const students = await Student.insertMany([
    { nis: '1001', nisn: '0001001', name: 'Andi Saputra', classId: classes[0]._id, gender: 'laki-laki', birthDate: new Date('2008-05-12'), address: 'Jl. Mawar 1', parentName: 'Bapak Andi', parentPhone: '08123456701', parentEmail: 'andi.parent@email.com', isActive: true },
    { nis: '1002', nisn: '0001002', name: 'Bella Putri', classId: classes[0]._id, gender: 'perempuan', birthDate: new Date('2008-07-20'), address: 'Jl. Melati 2', parentName: 'Ibu Bella', parentPhone: '08123456702', parentEmail: 'bella.parent@email.com', isActive: true },
    { nis: '1003', nisn: '0001003', name: 'Charlie', classId: classes[1]._id, gender: 'laki-laki', birthDate: new Date('2008-03-10'), address: 'Jl. Anggrek 3', parentName: 'Bapak Charlie', parentPhone: '08123456703', parentEmail: 'charlie.parent@email.com', isActive: true },
  ], { ordered: false }).catch(() => Student.find())

  // Absen contoh untuk hari ini
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  await Attendance.insertMany(
    students.map((s) => ({
      studentId: s._id,
      classId: s.classId,
      date: today,
      period: 1,
      status: 'hadir',
      note: '',
      createdBy: existingAdmin?._id || new mongoose.Types.ObjectId(),
    })),
    { ordered: false }
  ).catch(() => {})

  // Nilai contoh
  await Grade.insertMany(
    students.flatMap((s) =>
      subjects.map((sub) => ({
        studentId: s._id,
        subjectId: sub._id,
        classId: s.classId,
        type: 'uh',
        value: 80 + Math.floor(Math.random() * 15),
        academicYear: '2026/2027',
        semester: 1,
        createdBy: existingAdmin?._id || new mongoose.Types.ObjectId(),
      }))
    ),
    { ordered: false }
  ).catch(() => {})

  console.log('✅ Seed completed')
  console.log('   Subjects:', subjects.length)
  console.log('   Classes:', classes.length)
  console.log('   Teachers:', teachers.length)
  console.log('   Students:', students.length)
  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
