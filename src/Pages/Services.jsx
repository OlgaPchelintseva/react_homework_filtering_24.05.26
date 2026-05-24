import { Link, useSearchParams } from 'react-router-dom';
import shirtStans from './shirt-stans.jpg';
import shirtBlind from './shirt-blind.jpg';
import cap from './cap.jpg';
import sweatshirt from './sweatshirt.png';
import sweatshirtBeige from './sweatshirt-beige.jpg';
import shirtBeige from './shirt-beige.jpg';
import './Services.css';

const ARTICLES_DATA = [
    {id: 'shirt-stans',
     title: 'Футболка "Stans"',
     photo: shirtStans,
     category: 'shirt',
     description: 'Чёрная футболка с принтом в стиле стенс: на передней стороне логотип автофестиваля "MIDDAY", на задней стороне — стильное изображение нескольких автомобилей с низкой посадкой, подчёркивающее любовь к автокультуре. Модель выполнена из мягкого хлопка, имеет прямой крой и круглый вырез. Идеальный выбор для тех, кто ценит автомобильный стиль и хочет выразить свою индивидуальность.'
    },
    {id: 'shirt-blind',
     title: 'Футболка "Blind"',
     photo: shirtBlind,
     category: 'shirt',
     description: 'Чёрная футболка с ярким принтом: несколько красных автомобилей с закрывающимися фарами в динамичных ракурсах. Модель из мягкого хлопка, прямого кроя с круглым вырезом — стильный выбор для поклонников ретро‑авто и автомобильного дизайна.'
    },
    {id: 'baseball-cap',
     title: 'Кепка "MIDDAY"',
     photo: cap,
     category: 'cap',
     description: 'Стильная чёрная кепка с логотипом автофестиваля MIDDAY станет вашим верным спутником на мероприятиях и в повседневной жизни. Яркий элемент брендинга подчёркивает причастность к миру автокультуры и выделяет вас среди других.'
    },
    {id: 'sweatshirt',
     title: 'Худи "MIDDAY"',
     photo: sweatshirt,
     category: 'sweatshirt',
     description: 'Чёрный худи с логотипом автофестиваля MIDDAY — стильный и комфортный аксессуар для поклонников автомобильных событий. Свободный крой, качественный материал и заметный фирменный знак. Идеальный выбор для посещения фестиваля или повседневного образа в стиле кэжуал.'
    },
    {id: 'sweatshirt-beige',
     title: 'Худи "Japan"',
     photo: sweatshirtBeige,
     category: 'sweatshirt',
     description: 'Модель бежевого цвета украшена крупным принтом на спине: динамичный силуэт японского купе сочетается с традиционными мотивами (пагода, солнце) и фирменным логотипом фестиваля в фиолетовом градиенте. Универсальный крой и комфортная ткань делают худи идеальной базой для повседневных образов и посещения автомероприятий.'
    },
    {id: 'shirt-beige',
     title: 'Футболка "Japan"',
     photo: shirtBeige,
     category: 'shirt',
     description: 'Стильная бежевая футболка с выразительным JDM-принтом. На спине — композиция из силуэта японского купе, традиционной пагоды и стилизованного солнца.'
    }
]

function Services (){
    const [searchParams, setSearchParams] = useSearchParams();
    const searchQuery = searchParams.get('search') || '';
    const categoryQuery = searchParams.get('category') || '';

    const handleSearchChange = (e) => {
        const text = e.target.value;
        const newParams = new URLSearchParams(searchParams);

        if (text){
            newParams.set('search', text);
        } else {
            newParams.delete('search');
        }

        setSearchParams(newParams);
    };

    const handleCategoryChange = (e) => {
        const category = e.target.value;
        const newParams = new URLSearchParams(searchParams);

        if (category){
            newParams.set('category', category);
        } else {
            newParams.delete('category');
        }

        setSearchParams(newParams);
    };

    const filteredServices = ARTICLES_DATA.filter((service) => {
        const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || service.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = categoryQuery === '' || service.category === categoryQuery;
        return matchesSearch && matchesCategory;
    });

    const handleResetFilters = () => {
        setSearchParams({});
    };

    return (
        <>
            <h1 className='titleServices'>Товары в наличии</h1>
            <div className='filterBox'>
                <div className='filter'>
                    <label htmlFor="search-input">Поиск по названию</label>
                    <input type="text" id='search-input' value={searchQuery} onInput={handleSearchChange} />
                </div>
                <div className='filter'>
                    <label htmlFor="category-select">Категории товаров</label>
                    <select id="category-select" value={categoryQuery} onChange={handleCategoryChange}>
                        <option value="">Все категории</option>
                        <option value="shirt">Футболки</option>
                        <option value="sweatshirt">Худи</option>
                        <option value="cap">Кепки</option>
                    </select>
                </div>
                {(searchQuery || categoryQuery) && (
                    <button onClick={handleResetFilters} className='btnReset'>Сбросить все фильтры</button>
                )}
            </div>
            <div className='cardBox'>
                {filteredServices.length > 0 ? (
                    filteredServices.map((service) => (
                        <article key={service.id} className='card'>
                            <h2>{service.title}</h2>
                            <img src={service.photo} />
                            <p>{service.description}</p>
                            <Link to={`/services/${service.id}`} className='info'>Подробнее о товаре</Link>
                        </article>
                    ))
                ) : (<p>По вашему запросу ничего не найдено. Попробуйте изменить параметры поиска.</p>)
                }
            </div>
        </>
    );
};

export default Services;