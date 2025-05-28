export default function NotFoundPage() {
    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-start gap-6 p-6 md:p-10">
            <img 
                className="w-28 md:w-32" 
                src="/img/logot2m.png" 
                alt="Logo da empresa" 
                />
            <div className="w-full max-w-sm min-h-[350px] rounded-2xl bg-white p-6 shadow-md flex flex-col justify-center items-center text-center"><div>
                    <div className="text-5xl font-medium text-verde-t2m dark:text-white">404</div> 
                    <h1 className="text-lg text-gray-500 dark:text-gray-400">Página não encontrada!</h1>
                </div>
            </div>
        </div>
)}
