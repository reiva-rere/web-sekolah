import {Page} from "../components/Page.js";
export class AboutPage extends Page {
    renderContent() {
        return `
            <main>
                <h1>Tentang Sekolah</h1>
                <p>SMK Reiva berdiri sejak tahun 1990, berkomitmen mencetak generasi yang cerdas dan berkarakter.</p>
            </main>
        `;
    }
}