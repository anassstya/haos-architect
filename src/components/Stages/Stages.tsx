import './Stages.scss';
import Container from "react-bootstrap/Container";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import { CardBody, CardImg, CardText, CardTitle } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import React, {JSX} from "react";

export default function Stages(): JSX.Element {
    return (
        <Container className="stages">
            <h5 className="stages__main-title">ЭТАПЫ ПРОВЕДЕНИЯ</h5>

            <Row className="align-items-stretch">
                <Col xs={12} md={6} className="mb-4 d-flex">
                    <Card className="stages__card h-100 w-100">
                        <CardBody className="d-flex flex-column">
                            <CardTitle className="stages__title">[ 1 ] Вводное мероприятие</CardTitle>
                            <CardText className="stages__text flex-grow-1">
                                Знакомство с деятельностью бюро и компании-заказчика, постановка технического задания для команд-участников хакатона.
                            </CardText>
                            <CardImg className="stages__img mt-auto" variant="top" src="/images/stage1.png" alt="Этап 1" />
                        </CardBody>
                    </Card>
                </Col>

                <Col xs={12}  md={6} className="mb-4 d-flex">
                    <Card className="stages__card h-100 w-100">
                        <CardBody className="d-flex flex-column">
                            <CardTitle className="stages__title">[ 2 ] Лекции и самостоятельная работа</CardTitle>
                            <CardText className="stages__text flex-grow-1">
                                Разработка решений в команде, тематические лекции от приглашенных спикеров на темы связанные с задачей хакатона.
                            </CardText>
                            <CardImg className="stages__img mt-auto" variant="top" src="/images/stage2.png" alt="Этап 2" />
                        </CardBody>
                    </Card>
                </Col>

                <Col xs={12} md={6} className="mb-4 d-flex">
                    <Card className="stages__card h-100 w-100">
                        <CardBody className="d-flex flex-column">
                            <CardTitle className="stages__title">[ 3 ] Отбор финалистов</CardTitle>
                            <CardText className="stages__text flex-grow-1">
                                До финала проводится отбор финалистов, с фиксацией результата, тренировочным выступлением, предложениями по улучшению.
                            </CardText>
                            <CardImg className="stages__img mt-auto" variant="top" src="/images/stage3.png" alt="Этап 3" />
                        </CardBody>
                    </Card>
                </Col>

                <Col xs={12} md={6} className="mb-4 d-flex">
                    <Card className="stages__card h-100 w-100">
                        <CardBody className="d-flex flex-column">
                            <CardTitle className="stages__title">[ 4 ] Финальная презентация</CardTitle>
                            <CardText className="stages__text flex-grow-1">
                                Выступление команд перед экспертной комиссией (представители компании-заказчика, бюро), определение победителей, вручение призов.
                            </CardText>
                            <CardImg className="stages__img mt-auto" variant="top" src="/images/stage4.png" alt="Этап 4" />
                        </CardBody>
                    </Card>
                </Col>

            </Row>


            <Button className="button">Ближайший хакатон</Button>
        </Container>
    );
}
