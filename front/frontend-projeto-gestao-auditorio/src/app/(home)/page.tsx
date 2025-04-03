import Footer from '@/components/ui/footer';
import Header from '@/components/ui/header';
import Navbar from '@/components/ui/navbar';

export default function Home() {
    return (
        <div>
            <Header logoUrl="/assets/logo.svg" />
            <Navbar></Navbar>
            <div className="">
                <h1>Body</h1>
            </div>
            <Footer
                logoUrl="/assets/logo-footer.svg"
                flagUrl="/assets/brazil.svg"
            />
        </div>
    );
}
