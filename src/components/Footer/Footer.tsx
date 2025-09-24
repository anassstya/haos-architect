import {JSX} from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import './Footer.scss';


export default function Footer(): JSX.Element {
    return(
        <footer className="footer">
            <Container>
                <Row>
                    <Col>
                        <h2 className="footer__title">НАПИСАТЬ НАМ</h2>
                        <div className="footer__block">
                            <h3 className="footer__text">Контактные данные основателя</h3>
                            <p className="footer__text"> <span>Почта: </span>elizavetasnapkovskaa@gmail.com</p>
                            <p className="footer__text"> <span>Telegram: </span>@lisa_snap</p>
                        </div>
                        <div>
                            <h3 className="footer__text">Проектные контактные данные</h3>
                            <p className="footer__text"> <span>Почта: </span>haosarchitect@gmail.com</p>
                        </div>
                    </Col>

                    <Col>
                        <ul className="footer__list">
                            <li>О нас </li>
                            <li>Наш подход</li>
                            <li>Проекты</li>
                            <li>Команда</li>
                            <li>Контакты</li>
                            <li>Партнерство</li>
                        </ul>
                    </Col>
                </Row>
            </Container>

        </footer>
    )
}