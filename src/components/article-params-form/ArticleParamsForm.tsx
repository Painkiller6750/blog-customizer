import clsx from 'clsx';
import { useRef, useState } from 'react';
import styles from './ArticleParamsForm.module.scss';
import { ArrowButton } from 'components/arrow-button';
import { Button } from 'components/button';
import {
	ArticleStateType,
	OptionType,
	backgroundColors,
	contentWidthArr,
	defaultArticleState,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { useModalClose } from 'src/hooks/useModalClose';
import { RadioGroup } from '../radio-group';
import { Select } from '../select';
import { Separator } from '../separator';
import { Text } from '../text';

type ArticleParamsForm = (props: {
	setArticleStyleState: (articleState: ArticleStateType) => void;
}) => JSX.Element;

export const ArticleParamsForm: ArticleParamsForm = ({
	setArticleStyleState,
}) => {
	// 1. Состояние формы. Инициализируем ОДИН РАЗ при создании компонента.
	// Мы не передаем initialState как проп, чтобы избежать сброса при ререндере App.
	const [inputArticleStyleState, setInputArticleStyleState] =
		useState<ArticleStateType>(defaultArticleState);

	// 2. Состояние видимости
	const [isOpened, setIsOpened] = useState<boolean>(false);

	// 3. Ссылка на контейнер
	const containerRef = useRef<HTMLDivElement | null>(null);

	useModalClose({
		isOpened,
		setClosed: () => setIsOpened(false),
		containerRef,
	});

	// 4. Обработчик "Применить"
	const handleApplyClick = () => {
		// Применяем текущее состояние формы к статье
		setArticleStyleState(inputArticleStyleState);
		setIsOpened(false);
	};

	// 5. Обработчик "Сбросить"
	const handleResetClick = () => {
		// Сбрасываем форму к дефолту
		setInputArticleStyleState(defaultArticleState);
		// И сразу применяем дефолт к статье
		setArticleStyleState(defaultArticleState);
		setIsOpened(false);
	};

	// 6. Обработчик выбора опции
	const onOptionSelected =
		(optionName: keyof ArticleStateType) =>
		(selected: OptionType): void => {
			setInputArticleStyleState((prev) => ({
				...prev,
				[optionName]: selected,
			}));
		};

	return (
		<div ref={containerRef} className='form-container'>
			<ArrowButton
				willCloseOnClick={isOpened}
				onClick={() => setIsOpened(!isOpened)}
			/>
			<aside
				className={clsx(styles.container, isOpened && styles.container_open)}>
				{/* ВАЖНО: Убедись, что здесь нет onSubmit, который перезагружает страницу */}
				<form className={styles.form} onSubmit={(e) => e.preventDefault()}>
					<Text size={31} weight={800} uppercase>
						Задайте параметры
					</Text>
					<Select
						title='Шрифт'
						options={fontFamilyOptions}
						selected={inputArticleStyleState.fontFamilyOption}
						onChange={onOptionSelected('fontFamilyOption')}
					/>
					<RadioGroup
						key='font-size-group'
						title='Размер шрифта'
						name='fontSize'
						options={fontSizeOptions}
						selected={inputArticleStyleState.fontSizeOption}
						onChange={onOptionSelected('fontSizeOption')}
					/>
					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={inputArticleStyleState.fontColor}
						onChange={onOptionSelected('fontColor')}
					/>
					<Separator />
					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={inputArticleStyleState.backgroundColor}
						onChange={onOptionSelected('backgroundColor')}
					/>
					<Select
						title='Ширина контента'
						options={contentWidthArr}
						selected={inputArticleStyleState.contentWidth}
						onChange={onOptionSelected('contentWidth')}
					/>
					<div className={styles.bottomContainer}>
						{/* Порядок: Сначала Сбросить, потом Применить */}
						<Button
							title='Сбросить'
							htmlType='reset'
							type='clear'
							onClick={handleResetClick}
						/>
						<Button
							title='Применить'
							htmlType='submit'
							type='apply'
							onClick={handleApplyClick}
						/>
					</div>
				</form>
			</aside>
		</div>
	);
};
