import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import './Hackhathon.scss';

export default function Hackathon(){
    return(
        <Container className="hackathon">
            <h2 className="hackathon__main-title">Наш подход</h2>
            <p className="hackathon__main-subtitle">HAOS HACKATHON</p>

            <div className="hackathon__cover">
                <h4>HAOS hackathon</h4>

                <p className="hackathon__text" style={{color: '#366BA0'}}>Это конкурсный формат / отбор талантов, здесь студенты ведущих вузов бросают вызов реальной задаче от партнера-заказчика бюро HAOS.</p>
            </div>

            <div className="hackathon__info">
                <h4 className="hackathon__title">
                    АРХИТЕКТУРНЫЙ ХАКАТОН, <br/>
                   <span className="hackathon__title-bold">КАК НОВАЯ ТЕХНОЛОГИЯ <br/> </span>
                   <span className="hackathon__title-light"> СОЗДАНИЯ АРХИТЕКТУРНОГО КОНЦЕПТА</span>
                </h4>
                <Row>
                    <Col md={6} xs={12}>
                        <p className="hackathon__text">
                            Главная цель архитектурной концепции - отражение идеи, мы используем хакактон и студентов, как инструмент генерации большого количества идей за короткий промежуток времени и низкую стоимость.
                        </p>
                    </Col>
                    <Col md={6} xs={12}>
                        <p className="hackathon__text">
                            Студенческая архитектурная среда — место креативных идей, которые важно слышать и поддерживать создавая среду для развития.
                        </p>
                        <p className="hackathon__text">
                            Мы создаем эту среду, считая молодую силу двигателем прогресса!
                        </p>
                    </Col>
                </Row>
            </div>

        </Container>
    )
}