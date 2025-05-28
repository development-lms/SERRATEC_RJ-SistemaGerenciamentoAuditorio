import react from "react"

type NavItemProps = {
  icon: string;
  label: string;
};

const NavItem: React.FC<NavItemProps> = ({ icon, label }) => {
  return (
    <div className="flex items-center space-x-2 cursor-pointer hover:text-teal-700">
      <span className="text-xl">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
  );
};

type CardProps = {
  icon: string;
  label: string;
};

const Card: React.FC<CardProps> = ({ icon, label }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg p-6 flex flex-col items-center justify-center cursor-pointer">
      <div className="text-4xl mb-4">{icon}</div>
      <div className="text-center text-lg font-medium">{label}</div>
    </div>
  );
};

export default function admindashboard() {
    return (
       <div className="flex h-screen">

            {/*Barra lateral*/}
            <aside className="bg-verde-t2m w-64 p-6 flex flex-col text-black items-center">
                <div className="flex items-center mb-8">
                    <img 
                    src="/img/logot2m(2).png" 
                    alt="T2M logo"
                    className="h-28 mr-2" />
                </div>
                <h2 className="text-xl font-bold mb-2"> Olá, administrador!</h2>
                <p className="mb-4"> Seja bem-vindo ao ambiente virtual da T2M!</p>
                <p> Saiba mais sobre nossas ferramentas e confira as novidades da página inicial.</p>
            </aside>

            {/*Conteúdo principal*/}
            <main className="flex-1 bg-gray-200 p-8">
                
                {/*Navbar*/}
                <div className="flex justify-around items-center mb-8">
                    <div className="flex space-x-8">
                        <NavItem icon="🏠" label="Entrar" />
                        <NavItem icon="👤" label="Perfil" />
                        <NavItem icon="⚙️" label="Sistema" />
                        <NavItem icon="🏢" label="Auditórios" />
                        <NavItem icon="📅" label="Salas de reunião" />
                        <NavItem icon="📦" label="Coworking" />
                        <NavItem icon="📦" label="Sair" />
                    </div>
                </div>

                 {/*Cards*/}
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" >
                    <Card icon="🏢" label="Empresas cadastradas" />
                    <Card icon="➕🏢" label="Cadastrar empresas" />
                    <Card icon="➕👤" label="Cadastrar gestor" />
                    <Card icon="➕🏢" label="Cadastrar espaços" />
                    <Card icon="📑" label="Relatórios" />
                 </div>
            </main>
       </div>
)}