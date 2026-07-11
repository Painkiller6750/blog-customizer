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
	// user-entered style
	const [inputArticleStyleState, setInputArticleStyleState] =
		useState<ArticleStateType>(defaultArticleState);
	// visibility
	const [isOpened, setIsOpened] = useState<boolean>(false);
	// link to the container element
	const containerRef = useRef<HTMLDivElement | null>(null);

	useModalClose({
		isOpened,
		setClosed: () => setIsOpened(false),
		containerRef,
	});

	const handleApplyClick = () => {
		//const fakeEvent = { preventDefault: () => {} } as React.FormEvent<HTMLFormElement>;

		setArticleStyleState(inputArticleStyleState);
		setIsOpened(false);
	};

	const handleResetClick = () => {
		setInputArticleStyleState(defaultArticleState);
		setArticleStyleState(defaultArticleState);
		setIsOpened(false);
	};

	const onOptionSelected =
		(optionName: keyof ArticleStateType) =>
		(selected: OptionType): void => {
			setInputArticleStyleState({
				...inputArticleStyleState,
				[optionName]: selected,
			});
		};

	return (
		<div ref={containerRef} className='form-container'>
			<ArrowButton
				willCloseOnClick={isOpened}
				onClick={() => setIsOpened(!isOpened)}
			/>
			<aside
				className={clsx(styles.container, isOpened && styles.container_open)}>
				<form className={styles.form}>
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
						<Button
							title='Применить'
							variant='primary'
							onClick={handleApplyClick}
						/>
						<Button
							title='Сбросить'
							variant='secondary'
							onClick={handleResetClick}
						/>
					</div>
				</form>
			</aside>
		</div>
	);
};
