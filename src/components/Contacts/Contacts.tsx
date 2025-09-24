"use client";

import React, {JSX} from "react";
import Container from "react-bootstrap/Container";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import './Contacts.scss';

export default function Contacts(): JSX.Element {
    return (
        <Container className="contacts">
            <Row className="contacts__wrapper">
                <Col className="text-start">
                    <h2 className="contacts__title">СТАТЬ ЧАСТЬЮ НАШЕЙ ЭКОСИСТЕМЫ</h2>
                    <h3 className="contacts__subtitle">Если ты</h3>
                    <p className="contacts__text">
                        Заказчик, партнер, эдвайзер, хочешь стать частью команды.
                        Оставь заявку на сайте, описав цель сотрудничества, в ближайшее
                        время мы с вами свяжемся!
                    </p>
                    <Button className="button mx-0">
                        Отправить форму
                        <img src="/icons/arrow-white.svg" alt="arrow" className="contacts__icon" />
                    </Button>
                </Col>

                <Col md={6} xs={12} className="contacts__form">
                    <Form className="contacts__form-wrapper">
                        <Form.Group controlId="formName" className="mb-3">
                            <Form.Control type="text" placeholder="Ваше имя" className="form__item"/>
                        </Form.Group>

                        <Form.Group controlId="formTelegram" className="mb-3">
                            <Form.Control type="text" placeholder="Telegram nickname" className="form__item"/>
                        </Form.Group>

                        <Form.Group controlId="formGoal" className="mb-3">
                            <Form.Control
                                className="form__item"
                                type="text"
                                placeholder="Кратко опишите цель"
                            />
                        </Form.Group>
                    </Form>
                </Col>

            </Row>
        </Container>
    );
}
