import { Text } from 'components/text';
import styles from './Button.module.scss';

type ButtonVariant = 'primary' | 'secondary';

export const Button = ({
	title,
	onClick,
	type,
	variant = 'primary', //  «Применить» как default
}: {
	title: string;
	onClick?: () => void;
	type?: React.ButtonHTMLAttributes<HTMLButtonElement>['type'];
	variant?: ButtonVariant;
}) => {
	return (
		<button
			className={`${styles.button} ${styles[variant]}`}
			type={type}
			onClick={onClick}>
			<Text weight={800} uppercase>
				{title}
			</Text>
		</button>
	);
};
