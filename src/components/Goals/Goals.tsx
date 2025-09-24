import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import '../../app/globals.css';
import './Goals.scss';
import Card from "react-bootstrap/Card";
import {CardBody, CardImg, CardText, CardTitle} from "react-bootstrap";
import React, {JSX} from "react";
import Button from "react-bootstrap/Button";


export default function Goals(): JSX.Element{
    return(
        <Container className="goals">
            <Row className="justify-content-around ">
                <Col sm={10} xs={12} lg={5} md={6} className="mb-4 d-flex">
                    <Card className="goals__card h-100 w-100">
                        <CardBody className="d-flex flex-column">
                            <CardTitle className="goals__title">[ Цель проекта ]</CardTitle>
                            <CardText className="goals__text flex-grow-1">
                                Создать уникальное пространство, которое через телесный опыт
                                и метафору жизненного пути стимулирует рефлексию над вопросами
                                выбора, помощи, ложных ориентиров, одиночества и финала.
                            </CardText>
                            <CardImg className="goals__img mt-auto" variant="top" src="/images/goals1.png"  alt="goals 1" />
                        </CardBody>
                    </Card>
                </Col>

                <Col sm={10} xs={12} lg={5} md={6} className="mb-4 d-flex">
                    <Card className="goals__card h-100 w-100">
                        <CardBody className="d-flex flex-column">
                            <CardTitle className="goals__title">[ Функциональные зоны ]</CardTitle>
                            <CardText className="goals__text flex-grow-1">
                                <span>Центральная комната</span> «Ядро»: смысловой центр — место осознания,
                                внутренней тишины). <span>Вертикальная зона:</span>   «Рост» (метафора стремления,
                                труда, взросления). <span>Путь к «смерти»</span> Путь к «смерти»(символ ложного комфорта, автоматического
                                следования, фатализма).
                            </CardText>
                            <CardImg className="goals__img mt-auto" variant="top" src="/images/goals2.png"  alt="goals 2" />
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            <Row className="justify-content-center mt-4">
                <Col xs={12}>
                    <p className="text-center goals__description">
                        Мы всегда рады новым взглядам на наши проекты, открыты к помощи и
                        поддержке в их развитии. Готов стать частью этих амбициозных идей —
                        оставляй заявку!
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