import React, {JSX} from "react";
import Container from "react-bootstrap/Container";
import './Team.scss';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Card from "react-bootstrap/Card";
import {CardBody, CardImg, CardText, CardTitle} from "react-bootstrap";
import Button from "react-bootstrap/Button";


export default function Team(): JSX.Element {
   return(
       <Container className="team">
           <h2 className="team__title">Команда</h2>
           <p className="team__subtitle">те, кто едины с нами</p>

           <div className="team__cover">
               <Row className="justify-content-around ">
                   <Col sm={11} xs={12} lg={5} md={6} className="mb-4 d-flex">
                       <Card className="team__card h-100 w-100">
                           <CardBody className="d-flex flex-column">
                               <CardTitle className="team__name">Снапковская Елизавета</CardTitle>
                               <CardText className="team__text flex-grow-1 team__text">
                                   Founder
                               </CardText>
                               <CardImg className="team__img mt-auto" variant="top" src="/images/Liza.png"  alt="Founder" />
                           </CardBody>
                       </Card>
                   </Col>

                   <Col sm={11} xs={12} lg={5} md={6} className="mb-4 d-flex">
                       <Card className="team__card h-100 w-100">
                           <CardBody className="d-flex flex-column">
                               <CardTitle className="team__name">Хакимова Лиана</CardTitle>
                               <CardText className="team__text flex-grow-1 team__text">
                                   Co-founder
                               </CardText>
                               <CardImg className="team__img mt-auto" variant="top" src="/images/Liana.png"  alt="Co-founder" />
                           </CardBody>
                       </Card>
                   </Col>
               </Row>

               <Row className="my-4 justify-content-center">
                   <Col sm={11} xs={12} lg={11}>
                       <Card className="position-relative text-center team__card-bottom">

                           <div
                               className="position-absolute top-0 start-50"
                               style={{
                                   transform: "translate(-50%, -50%)",
                                   backgroundColor: "white",
                                   padding: "0 15px"
                               }}
                           >
                               <img
                                   src="/images/dailyChallenge.png"
                                   alt="logo"
                                   className="team__logo"
                               />
                           </div>
                            <Row>
                                <Col md={6} xs={12}>
                                    <CardBody>
                                        <div className="team__text team__text-first">
                                            <p><span>
                                                HAOS архитектурное концепт-бюро, входящее в экосистему венчурной компании Daily Challenge
                                            </span></p>
                                            <p><span>Наша миссия</span>
                                                — поддерживать молодые команды и внедрять инновации в ключевые отрасли, включая архитектуру и девелопмент.</p>
                                        </div>
                                    </CardBody>
                                </Col>

                                <Col md={6} xs={12} >
                                    <CardBody>
                                        <div className="team__text">
                                            <p><span>Daily Challenge</span> — международная венчурная платформа, объединяющая:</p>
                                            <p>| Акселератор для стартапов; <br/>
                                                | Инвестиционный фонд (рост портфеля с $500K до $45M за 4 года); <br/>
                                                | Лидерскую программу для студентов (120+ участников из МГУ, ВШЭ, ИТМО).
                                            </p>
                                        </div>
                                    </CardBody>
                                </Col>
                            </Row>
                           <Row>
                               <Col>
                                   <Button className="button ">
                                       Узнать больше
                                       <img className="team__icon" src="/icons/arrow-white.svg" alt=""/>
                                   </Button>
                               </Col>
                           </Row>
                       </Card>
                   </Col>
               </Row>

           </div>
       </Container>
   )
}