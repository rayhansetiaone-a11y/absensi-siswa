"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  ClipboardCheck,
  RotateCcw,
  Search,
  Users,
  X,
} from "lucide-react";

type AttendanceStatus = "hadir" | "tidak_hadir" | null;

type Student = {
  id: number;
  name: string;
  className: string;
  status: AttendanceStatus;
};

const initialStudents: Student[] = [
  { id: 1, name: "Ahmad Fauzan", className: "XI RPL 1", status: null },
  { id: 2, name: "Andi Setiawan", className: "XI RPL 1", status: null },
  { id: 3, name: "Budi Santoso", className: "XI RPL 1", status: null },
  { id: 4, name: "Candra Wijaya", className: "XI RPL 1", status: null },
  { id: 5, name: "Dimas Saputra", className: "XI RPL 1", status: null },
  { id: 6, name: "Fajar Ramadhan", className: "XI RPL 1", status: null },
  { id: 7, name: "Galih Pratama", className: "XI RPL 1", status: null },
  { id: 8, name: "Hendra Kurniawan", className: "XI RPL 1", status: null },
  { id: 9, name: "Ilham Maulana", className: "XI RPL 1", status: null },
  { id: 10, name: "Joko Firmansyah", className: "XI RPL 1", status: null },
  { id: 11, name: "Kevin Alvaro", className: "XI RPL 1", status: null },
  { id: 12, name: "Muhammad Rizky", className: "XI RPL 1", status: null },
  { id: 13, name: "Naufal Akbar", className: "XI RPL 1", status: null },
  { id: 14, name: "Rafi Ramadhan", className: "XI RPL 1", status: null },
  { id: 15, name: "Rangga Pratama", className: "XI RPL 1", status: null },
  { id: 16, name: "Reza Maulana", className: "XI RPL 1", status: null },
  { id: 17, name: "Satria Wijaya", className: "XI RPL 1", status: null },
  { id: 18, name: "Yoga Pratama", className: "XI RPL 1", status: null },
  { id: 19, name: "Zaki Firmansyah", className: "XI RPL 1", status: null },
  { id: 20, name: "Rayhan Setiawan", className: "XI RPL 1", status: null },
];

export default function Home() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState(false);

  // Ambil data yang pernah disimpan
  useEffect(() => {
    const savedData = localStorage.getItem("absensi-siswa");

    if (savedData) {
      try {
        setStudents(JSON.parse(savedData));
      } catch {
        localStorage.removeItem("absensi-siswa");
      }
    }
  }, []);

  // Tanggal hari ini
  const date = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Statistik
  const total = students.length;

  const hadir = students.filter(
    (student) => student.status === "hadir"
  ).length;

  const tidakHadir = students.filter(
    (student) => student.status === "tidak_hadir"
  ).length;

  const belumDiabsen = students.filter(
    (student) => student.status === null
  ).length;

  // Search
  const filteredStudents = useMemo(() => {
    return students.filter((student) =>
      student.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [students, search]);

  // Ubah status siswa
  const updateStatus = (
    id: number,
    status: "hadir" | "tidak_hadir"
  ) => {
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === id
          ? { ...student, status }
          : student
      )
    );

    setSaved(false);
  };

  // Simpan
  const saveAttendance = () => {
    localStorage.setItem(
      "absensi-siswa",
      JSON.stringify(students)
    );

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  // Reset
  const resetAttendance = () => {
    const confirmed = window.confirm(
      "Yakin ingin mereset semua absensi?"
    );

    if (!confirmed) return;

    const resetStudents = students.map((student) => ({
      ...student,
      status: null,
    }));

    setStudents(resetStudents);

    localStorage.removeItem("absensi-siswa");

    setSaved(false);
  };

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-slate-900">

      {/* Background Decoration */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-300/20 blur-3xl" />

        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-purple-300/20 blur-3xl" />

        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-cyan-300/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* HEADER */}
        <header className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <div>

            <div className="mb-2 flex items-center gap-2">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-lg">
                <ClipboardCheck size={21} />
              </div>

              <span className="font-bold tracking-tight">
                Absensi<span className="text-blue-600">Ku</span>
              </span>

            </div>

            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
              Absensi Siswa
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Kelola kehadiran siswa dengan mudah dan cepat.
            </p>

          </div>

          {/* DATE */}
          <div className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-xl">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <CalendarDays size={20} />
            </div>

            <div>

              <p className="text-xs font-medium text-slate-400">
                Hari ini
              </p>

              <p className="text-sm font-bold">
                {date}
              </p>

            </div>

          </div>

        </header>

        {/* SUMMARY */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <SummaryCard
            title="Total Siswa"
            value={total}
            icon={<Users size={20} />}
            description="Jumlah siswa"
            iconClass="bg-blue-50 text-blue-600"
          />

          <SummaryCard
            title="Hadir"
            value={hadir}
            icon={<Check size={20} />}
            description="Siswa hadir"
            iconClass="bg-emerald-50 text-emerald-600"
          />

          <SummaryCard
            title="Tidak Hadir"
            value={tidakHadir}
            icon={<X size={20} />}
            description="Siswa tidak hadir"
            iconClass="bg-red-50 text-red-600"
          />

          <SummaryCard
            title="Belum Diabsen"
            value={belumDiabsen}
            icon={<ClipboardCheck size={20} />}
            description="Belum memiliki status"
            iconClass="bg-amber-50 text-amber-600"
          />

        </section>

        {/* MAIN CARD */}
        <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-xl shadow-slate-200/50 backdrop-blur-xl">

          {/* TOP */}
          <div className="border-b border-slate-100 p-5 sm:p-6">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

              <div>

                <h2 className="text-xl font-bold">
                  Daftar Siswa
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Tentukan status kehadiran setiap siswa.
                </p>

              </div>

              {/* SEARCH */}
              <div className="relative w-full lg:w-80">

                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama siswa..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />

              </div>

            </div>

          </div>

          {/* DESKTOP TABLE */}
          <div className="hidden overflow-x-auto md:block">

            <table className="w-full">

              <thead>

                <tr className="border-b border-slate-100 bg-slate-50/70 text-left text-xs uppercase tracking-wider text-slate-400">

                  <th className="px-6 py-4 font-semibold">
                    No
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Nama Siswa
                  </th>

                  <th className="px-6 py-4 font-semibold">
                    Kelas
                  </th>

                  <th className="px-6 py-4 text-center font-semibold">
                    Status Kehadiran
                  </th>

                </tr>

              </thead>

              <tbody>

                {filteredStudents.map((student) => (

                  <StudentRow
                    key={student.id}
                    student={student}
                    onStatusChange={updateStatus}
                  />

                ))}

              </tbody>

            </table>

          </div>

          {/* MOBILE */}
          <div className="space-y-3 p-4 md:hidden">

            {filteredStudents.map((student) => (

              <MobileStudentCard
                key={student.id}
                student={student}
                onStatusChange={updateStatus}
              />

            ))}

          </div>

          {/* EMPTY SEARCH */}
          {filteredStudents.length === 0 && (

            <div className="px-6 py-16 text-center">

              <Search
                className="mx-auto mb-3 text-slate-300"
                size={40}
              />

              <h3 className="font-bold">
                Siswa tidak ditemukan
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Coba cari menggunakan nama yang berbeda.
              </p>

            </div>

          )}

          {/* BOTTOM */}
          <div className="flex flex-col gap-4 border-t border-slate-100 bg-slate-50/50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

            <div className="text-sm text-slate-500">

              <span className="font-semibold text-slate-700">
                {hadir + tidakHadir}
              </span>{" "}

              dari{" "}

              <span className="font-semibold text-slate-700">
                {total}
              </span>{" "}

              siswa sudah diabsen.

            </div>

            <div className="flex flex-col gap-2 sm:flex-row">

              {/* RESET */}
              <button
                onClick={resetAttendance}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
              >

                <RotateCcw size={17} />

                Reset

              </button>

              {/* SAVE */}
              <button
                onClick={saveAttendance}
                className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-blue-600 active:translate-y-0"
              >

                <Check size={17} />

                Simpan Absensi

              </button>

            </div>

          </div>

        </section>

        {/* SUCCESS NOTIFICATION */}
        {saved && (

          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white px-5 py-4 shadow-2xl">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">

              <Check size={18} />

            </div>

            <div>

              <p className="text-sm font-bold">
                Absensi berhasil disimpan
              </p>

              <p className="text-xs text-slate-500">
                Data tersimpan di browser.
              </p>

            </div>

          </div>

        )}

        {/* FOOTER */}
        <footer className="py-8 text-center text-xs text-slate-400">
          AbsensiKu • Frontend Attendance System
        </footer>

      </div>

    </main>
  );
}


/* =====================================================
   SUMMARY CARD
===================================================== */

function SummaryCard({
  title,
  value,
  icon,
  description,
  iconClass,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  description: string;
  iconClass: string;
}) {
  return (

    <div className="rounded-3xl border border-white/80 bg-white/75 p-5 shadow-lg shadow-slate-200/40 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-xl">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-2 text-3xl font-black tracking-tight">
            {value}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            {description}
          </p>

        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${iconClass}`}
        >
          {icon}
        </div>

      </div>

    </div>

  );
}


/* =====================================================
   DESKTOP STUDENT ROW
===================================================== */

function StudentRow({
  student,
  onStatusChange,
}: {
  student: Student;

  onStatusChange: (
    id: number,
    status: "hadir" | "tidak_hadir"
  ) => void;
}) {

  return (

    <tr className="border-b border-slate-100 transition hover:bg-slate-50/70">

      {/* NUMBER */}
      <td className="px-6 py-4 text-sm font-semibold text-slate-400">
        {String(student.id).padStart(2, "0")}
      </td>

      {/* NAME */}
      <td className="px-6 py-4">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-slate-100 to-slate-200 text-sm font-bold text-slate-600">
            {student.name.charAt(0)}
          </div>

          <span className="text-sm font-bold">
            {student.name}
          </span>

        </div>

      </td>

      {/* CLASS */}
      <td className="px-6 py-4">

        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
          {student.className}
        </span>

      </td>

      {/* STATUS */}
      <td className="px-6 py-4">

        <div className="flex justify-center gap-2">

          <StatusButton
            active={student.status === "hadir"}
            type="hadir"
            onClick={() =>
              onStatusChange(student.id, "hadir")
            }
          />

          <StatusButton
            active={student.status === "tidak_hadir"}
            type="tidak_hadir"
            onClick={() =>
              onStatusChange(student.id, "tidak_hadir")
            }
          />

        </div>

      </td>

    </tr>

  );
}


/* =====================================================
   MOBILE STUDENT CARD
===================================================== */

function MobileStudentCard({
  student,
  onStatusChange,
}: {
  student: Student;

  onStatusChange: (
    id: number,
    status: "hadir" | "tidak_hadir"
  ) => void;
}) {

  return (

    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">

      <div className="mb-4 flex items-center gap-3">

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 font-bold text-slate-600">
          {student.name.charAt(0)}
        </div>

        <div>

          <p className="font-bold">
            {student.name}
          </p>

          <p className="text-xs text-slate-400">
            #{String(student.id).padStart(2, "0")} •{" "}
            {student.className}
          </p>

        </div>

      </div>

      <div className="grid grid-cols-2 gap-2">

        <StatusButton
          active={student.status === "hadir"}
          type="hadir"
          fullWidth
          onClick={() =>
            onStatusChange(student.id, "hadir")
          }
        />

        <StatusButton
          active={student.status === "tidak_hadir"}
          type="tidak_hadir"
          fullWidth
          onClick={() =>
            onStatusChange(student.id, "tidak_hadir")
          }
        />

      </div>

    </div>

  );
}


/* =====================================================
   STATUS BUTTON
===================================================== */

function StatusButton({
  active,
  type,
  onClick,
  fullWidth = false,
}: {
  active: boolean;
  type: "hadir" | "tidak_hadir";
  onClick: () => void;
  fullWidth?: boolean;
}) {

  const isPresent = type === "hadir";

  return (

    <button
      onClick={onClick}
      className={`flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
        fullWidth ? "w-full" : "min-w-32"
      } ${
        active
          ? isPresent
            ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
            : "bg-red-500 text-white shadow-lg shadow-red-500/20"
          : "border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50"
      }`}
    >

      {isPresent ? (
        <Check size={16} />
      ) : (
        <X size={16} />
      )}

      {isPresent ? "Hadir" : "Tidak Hadir"}

    </button>

  );
}