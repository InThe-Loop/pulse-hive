export default function Footer() {
    return (
        <footer className="app-shell-footer">
            <span className="app-shell-footer-copy">
                &copy; {new Date().getFullYear()} leedie. All rights reserved.
            </span>

            <div className="app-shell-footer-brand">
                <div className="sidebar-brand footer-brand">
                    <div className="brand-symbol footer-size">+</div>
                    <span className="brand-wordmark footer-wordmark">leedie</span>
                </div>
                <span className="app-shell-footer-tagline">
                    From hello to sold.
                </span>
            </div>
        </footer>
    );
}
