import { Header } from "../components/Header";

export function HelpScreen({ userName, goBack }) {
    return (
        <main className="screen" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Header title="Centro de Ayuda" subtitle="Documentación oficial" back={goBack} userName={userName} />
            
            <div style={{ flex: 1, padding: '0 10px', backgroundColor: 'white' }}>
                <iframe 
                    src="/AyudaHTML/Ayuda-EcoGuia.html" 
                    title="Ayuda de EcoGuía"
                    style={{ width: '100%', height: '100%', border: 'none' }}
                />
            </div>
        </main>
    );
}