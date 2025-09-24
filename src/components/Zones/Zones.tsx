import React, {JSX} from "react";
import Container from "react-bootstrap/Container";
import './Zones.scss';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";

export default function Zones(): JSX.Element {
    return (
        <Container className="zones">
            <div className="zones__wrapper">
                <h4 className="zones__title">[ Функциональные зоны ] </h4>
                <p className="zones__text-bold zones__text">Рабочее пространство:</p>
                <ul className="zones__text">
                    <li>Нижний уровень — открытые рабочие пространства, коворкинги, лаборатории, учебные классы и
                        акселерационные программы. Здесь молодые предприниматели получают доступ к ресурсам, экспертизе и сообществу.
                    </li>
                    <li>
                        Средний уровень — офисы для компаний, прошедших первые этапы развития, пространства для инвесторов и стратегических партнеров.
                    </li>
                    <li>
                        Верхний уровень — эксклюзивные зоны для зрелых бизнесов, инновационных лидеров и венчурных фондов, достигших значимых результатов и влияющих на индустрию.
                    </li>
                </ul>
                <Row>
                    <Col sm={12}  md={7}>
                        <p className="zones__text">
                            <span className="zones__text-bold">Жилой блок</span>
                            — апартаменты для резидентов Startup Hub, обеспечивающие комфортную среду
                            для тех, кто активно вовлечен в процесс создания и развития инноваций.
                        </p>
                        <p  className="zones__text">
                            <span className="zones__text-bold">Блок университета (магистратура)</span>
                            — образовательные программы, ориентированные
                            на предпринимательство, технологическое развитие и архитектуру будущего. Здесь
                            студенты получают передовые знания и участвуют в практических стартап-проектах.
                        </p>
                    </Col>
                    <Col sm={12} md={5} className="zones__col-img">
                        <img src="/images/zones-img.png" alt="zone" className="zones__img"/>
                    </Col>
                </Row>
            </div>
            <Row className="justify-content-center mt-4">
                <Col xs={12}>
                    <p className="text-center zones__description">
                        Мы всегда рады новым взглядам на наши проекты, открыты к помощи и поддерже
                        в их развитии, готов стать частью этих амбициозных идей, оставляй заявку!
                    </p>
                </Col>
                <Col xs="auto">
                    <Button className="button">
                        Могу быть полезен(-на) проекту
                        <img src="/icons/arrow-white.svg" alt="arrow" className="goals__icon" />
                    </Button>
                </Col>
            </Row>

        </Container>
    )
}