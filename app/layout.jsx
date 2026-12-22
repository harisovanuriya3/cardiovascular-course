import "./globals.css";
import "./cardiac-cycle-lab.css";
import StudyTimer from "./StudyTimer";
export const metadata = { title: "Интерактивная физиология сердечно-сосудистой системы", description: "Учебник нормальной физиологии сердца и сосудов для студентов-медиков. Русскоязычный учебный текст. Сопровождение RU / EN / KZ." };
export default function RootLayout({children}) { return <html lang="ru"><body>{children}<StudyTimer /></body></html>; }
