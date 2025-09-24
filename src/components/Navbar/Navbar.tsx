"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import '../../app/globals.css';
import "./Navbar.scss";

type NavLink = {
    href: string;
    label: string;
};

const navLinks: NavLink[] = [
    { href: "#about", label: "О нас" },
    { href: "#approach", label: "Наш подход" },
    { href: "#projects", label: "Проекты" },
    { href: "#team", label: "Команда" },
    { href: "#contact", label: "Контакты" },
];

export default function CustomNavbar() {
    const [expanded, setExpanded] = useState(false);

    return(
        <>
        {expanded && <div className="navbar__overlay" onClick={() => setExpanded(false)}></div>}
        <Navbar expand="lg" expanded={expanded} fixed="top" className="navbar">
            <Container className="navbar__container">
                <Navbar.Brand className="brand">
                    <Link href="/" className="navbar__brand">
                        Haos Architect
                    </Link>
                </Navbar.Brand>

                <Navbar.Toggle
                    aria-controls="basic-navbar-nav"
                    onClick={() => setExpanded(!expanded)}
                    className="navbar__toggle"
                />

                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="navbar__menu">
                        <>
                            {navLinks.map((link) => (
                                <Nav.Item key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="navbar__link"
                                        onClick={() => setExpanded(false)}
                                    >
                                        {link.label}
                                    </Link>
                                </Nav.Item>
                            ))}
                        </>
                    </Nav>

                    <Button className="navbar__button--mobile navbar__button" onClick={() => setExpanded(false)}>
                        Заказать проект
                        <img src="/icons/arrow.svg" alt="arrow"/>
                    </Button>
                </Navbar.Collapse>

                <Button className="navbar__button">
                    Заказать проект
                    <img src="/icons/arrow.svg" alt="arrow" />
                </Button>

            </Container>
        </Navbar>
        </>
    )


}
