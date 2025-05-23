export default function NotFoundPage() {
    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
            <div className="flex min-h-svh items-center gap-x-[30-px] rounded-lg border-1 border-textgray-500 bg-white p-8 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-verde">
                <img className="shrink-0" src="img/logot2m.png" alt="Logo da empresa" />
                <div>
                    <div className="text-xl font-medium text-black dark:text-white">404</div> 
                    <p className="text-gray-500 dark:text-gray-400">Página não encontrada!</p>
                </div>
            </div>
        </div>
)}
