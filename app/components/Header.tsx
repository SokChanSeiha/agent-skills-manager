import Link from "next/link";

export default function Header() {
    console.log('Header');
    return(
        <div className="navbar bg-base-100 shadow-sm">
            <a className="btn btn-ghost text-xl">My App</a>
            <div className="flex-1"></div>
            <ul className="menu menu-horizontal p-0">
                {/* using Link components for navigation without refresh the page,  while using <a> will do the refresh */}
                <li><Link href='/skills'>Skills</Link></li>
                <li><Link href='/about'>About</Link></li>
                <li><Link href='/login'>Login</Link></li>
                <li><Link href='/register'>Register</Link></li>
            </ul>
        </div>
        )
}