import './Object.scss';
import Container from "react-bootstrap/Container";
import React, {JSX} from "react";
export default function Object(): JSX.Element {
    return(
        <Container className="object">
            <h4 className="object__title">Проекты</h4>
            <p className="object__subtitle">Креатив внутри бюро</p>
            <div className="object__cover">
                <h5>
                    ДЛЯ НАС ВАЖНО НЕ ТОЛЬКО РЕШАТЬ ЗАДАЧИ ЗАКАЗЧИКА, НО И
                    <span style={{color: '#000'}}> СОЗДАВАТЬ ИННОВАЦИЮ</span> САМОСТОЯТЕЛЬНО, <span>ВНУТРИ БЮРО</span>
                </h5>

                <p className="object__name">Арт-объект. Хаос</p>
                <p className="object__text">
                    Пространственная метафора жизни человека: путь, выбор, рост, одиночество и смерть.
                    Это иммерсивный лабиринт, где архитектура становится воплощением сознания — сложного,
                    нелинейного и многозначного. Объект предполагает прохождение как физическое, так и ментальное:
                    зритель становится участником пути, проживая символические этапы жизни.
                </p>
                <img className={'object__img'} src="/images/object.png" alt="art"/>
            </div>

              <img className={'object__img-mobile'} src="/images/object.png" alt="art"/>
        </Container>
    )
}