import CustomNavbar from "../Navbar/Navbar";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import '../../app/globals.css';
import './Header.scss';
import {JSX} from "react";

export default function Header(): JSX.Element {
    return (
        <header className="header">
            <CustomNavbar />

            <Container className="header__container">
                <Row className="align-items-start">
                    <Col xs={12} md={12} className="header__block">
                        <p className="header__text">Архитектурное <br /> концепт-бюро будущего</p>
                        <h1 className="header__name">HAOS <br /> ARCH i TECT</h1>
                        <p className="header__subtitle">
                            Здесь свежие идеи рождаются на стыке молодого креатива,
                            искусственного интеллекта и рыночных реалий
                        </p>
                    </Col>

                    <Col xs={12} md={12} className="header__block--mobile relative">
                        <h1 className="header__name">HAOS <br /> ARCH i TECT</h1>
                        <p className="header__text">Архитектурное <br /> концепт-бюро будущего</p>
                        <p className="header__subtitle">
                            Здесь свежие идеи рождаются на стыке молодого креатива,
                            искусственного интеллекта и рыночных реалий
                        </p>
                        <img className="header__ellipse" src="/background/ellipse.png" alt=""/>
                    </Col>
                </Row>
            </Container>
        </header>
    );
}
