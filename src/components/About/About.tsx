import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import '../../app/globals.css';
import './About.scss';
import {JSX} from "react";

export default function About(): JSX.Element {
    return (
        <section className="about">
            <Container>
                <h2 className="about__title">О нас</h2>
                <p className="about__subtitle">HAOS - ЭТО ВОЗМОЖНОСТЬ</p>

                <Row className="align-items-stretch">
                    <Col md={6} className="about__firstCol">
                        <div>
                            <p className="about__header">
                                <span>ЗАКАЗЧИКАМ </span>
                                — <br/> ДОСТУПА К СМЕЛЫМ И СВЕЖИМ РЕШЕНИЯМ
                            </p>

                            <ul className="about__list">
                                <li className="about__list-item">
                                    <strong className="strong-1">01. Скорость</strong>
                                </li>
                                <li className="about__list-item">
                                    <strong className="strong-2">02. Низкая стоимость</strong>
                                    <div className="about__list-subtext">
                                        За счет работы студентов и внедрения ИИ на каждом этапе работы
                                    </div>
                                </li>
                                <li className="about__list-item">
                                    <strong className="strong-1">03. Вариативность</strong>
                                    <div className="about__list-subtext">
                                        Несколько вариантов решений в формате студенческого конкурса талантов (хакатон)
                                    </div>
                                </li>
                                <li className="about__list-item">
                                    <strong className="strong-2">04. Социальная миссия</strong>
                                    <div className="about__list-subtext">
                                        Поддержка в развитии студентов и реализации их идей
                                    </div>
                                </li>
                            </ul>
                        </div>


                        <Button className="button" variant="primary">
                            Заказать проект
                        </Button>
                    </Col>

                    <Col md={6} className="about__secondCol">
                        <div>
                            <p className="about__header">
                                <span>Студентам  </span>
                                — <br/> реализации творческого потенцияала
                            </p>

                            <ul className="about__list">
                                <li className="about__list-item">
                                    <strong className="strong-1">01. Работа с заказчиками </strong>
                                </li>
                                <li className="about__list-item">
                                    <strong className="strong-2">02. Коммерческий опыт</strong>
                                    <div className="about__list-subtext">
                                        Шанс в рамках хакатона столкнутся с реальной задачей рынка и получить денежный приз
                                    </div>
                                </li>
                                <li className="about__list-item">
                                    <strong className="strong-1">03. Пространство для креатива</strong>
                                    <div className="about__list-subtext">
                                        Мы разделяем желание студентов к созданию новых прорывных решений, именно такие проекты мы создаем внутри
                                    </div>
                                </li>
                                <li className="about__list-item">
                                    <strong className="strong-2">04. Менторство практиков</strong>
                                    <div className="about__list-subtext">
                                        За каждым внутренним проектом закреплен ментор-архитектор, помогающий в их развитии
                                    </div>
                                </li>
                                <li className="about__list-item">
                                    <strong className="strong-1">05. Международные конкурсы </strong>
                                    <div className="about__list-subtext">
                                        Коммерческим финалом любого проекта является участие в конкурсах, которые мы помогаем оформлять, подавать и продвигать
                                    </div>
                                </li>
                                <li className="about__list-item">
                                    <strong className="strong-2">06. Наш проект — твой диплом</strong>
                                    <div className="about__list-subtext">
                                        Все проекты разработанные в рамках бюро с помощью команды и менторов можно использовать, как курсовые и дипломые работы
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <Button className="button" variant="primary">
                            Стать частью команды
                        </Button>
                    </Col>

                </Row>
            </Container>
        </section>
    );
}
