import Link from "next/link";

export default function Layout({ children }) {
    return (
        <div>
            <header style={{
                display: "flex",
                gap: "16px",
                padding: "14px 24px",
                backgroundColor: "#1f2937",
                color: "#ffffff",
                borderBottom: "3px solid #2563eb",
            }}>
                <Link href="/" style={{ color: "#ffffff", textDecoration: "none", fontWeight: "600" }}>
                    Home
                </Link>
                <Link href="/blog" style={{ color: "#ffffff", textDecoration: "none", fontWeight: "600" }}>
                    Blog
                </Link>
                <Link href="/about" style={{ color: "#ffffff", textDecoration: "none", fontWeight: "600" }}>
                    About
                </Link>
            </header>

            <main style={{ padding: "24px" }}>{children}</main>
        </div>
    );
}