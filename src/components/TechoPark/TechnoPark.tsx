import {JSX} from "react";
import Container from "react-bootstrap/Container";
import './Technopark.scss';

export default function TechnoPark(): JSX.Element {
    return (
        <Container>
            <div className="technopark">
                <h4 className="technopark__title">Инновационный технопарк. StartUp Hub</h4>
                <h4 className="technopark__title-mobile">Инновационный технопарк.<br/> StartUp Hub</h4>
                <p className="technopark__text">Инновационный технопарк, интегрирующий рабочие, образовательные и жилые пространства,
                    формирует среду, поддерживающую развитие стартапов и предпринимательства. Здание представляет
                    собой перевернутую пирамиду, символизирующую путь стартапера: от начального этапа экспериментов
                    и обучения до выхода на рынок и масштабирования.
                </p>
              <img className="technopark__img mx-auto" src="/images/technopark-img.png" alt="technopark"/>
            </div>
            <img className="technopark__img-mobile mx-auto" src="/images/technopark-img.png" alt="technopark"/>
        </Container>
    )
}