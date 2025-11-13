import clsx from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { Text } from 'src/ui/text';
import { OptionType, fontSizeOptions, fontFamilyOptions, fontColors, backgroundColors,
	contentWidthArr, ArticleStateType,
	defaultArticleState} from 'src/constants/articleProps';
import { useEffect, useRef, useState } from 'react';

import styles from './ArticleParamsForm.module.scss';

type FormProps = {
	setState: React.Dispatch<React.SetStateAction<ArticleStateType>>;
}

export const ArticleParamsForm = ({setState}: FormProps) => {

	const [isOpen, setIsOpen] = useState(false);
	const asideRef = useRef<HTMLDivElement>(null);

  const [selectedFontSize, setSelectedFontSize] = useState<OptionType>(fontSizeOptions[0]);
	const [selectedFont, setSelectedFont] = useState<OptionType>(fontFamilyOptions[0]);
	const [selectedFontColors, setSelectedFontcolors] = useState<OptionType>(fontColors[0]);
	const [selectedBackgroundColors, setSelectedBackgroundColors] = useState<OptionType>(backgroundColors[0]);
	const [selectedContentWidth, setSelectedContentWidth] = useState<OptionType>(contentWidthArr[0]);

	const handleClick = () => setIsOpen((prev) => !prev);

	useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!asideRef.current) return;
  
      // если по элементу формы не кликнули → закрываем
      if (!asideRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
  }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

	const handleApply = () => {
		const newArticleState: ArticleStateType = {
      fontColor: selectedFontColors,
			fontFamilyOption: selectedFont,
			fontSizeOption: selectedFontSize,
      backgroundColor: selectedBackgroundColors,
			contentWidth: selectedContentWidth,
		}
		setState(newArticleState);
	};
	
	const handleReset = () => {
		setState(defaultArticleState);

		setSelectedFont(defaultArticleState.fontFamilyOption);
    setSelectedFontcolors(defaultArticleState.fontColor);
    setSelectedBackgroundColors(defaultArticleState.backgroundColor);
    setSelectedContentWidth(defaultArticleState.contentWidth);
    setSelectedFontSize(defaultArticleState.fontSizeOption);
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={handleClick} />
			<aside ref={asideRef} className={clsx(styles.container, { [styles.container_open]: isOpen })}>
				<form className={styles.form}>
					<Text size={31} weight={800} uppercase={true} align='left'>
            Задайте параметры
					</Text>
					<Select
					  selected={selectedFont}
					  options={fontFamilyOptions}
					  onChange={setSelectedFont}
					  title='Шрифт'
					/>
					<RadioGroup
					  name='font-size'
						title='Размер шрифта'
						options={fontSizeOptions}
						selected={selectedFontSize}
						onChange={setSelectedFontSize}
					/>
					<Select
					  selected={selectedFontColors}
						options={fontColors}
					  onChange={setSelectedFontcolors}
					  title='Цвет шрифта'
					/>
					<Separator />
					<Select
					  selected={selectedBackgroundColors}
						options={backgroundColors}
					  onChange={setSelectedBackgroundColors}
					  title='Цвет фона'
					/>
					<Select
					  selected={selectedContentWidth}
						options={contentWidthArr}
					  onChange={setSelectedContentWidth}
					  title='Ширина контента'
					/>
					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' onClick={handleReset} />
						<Button title='Применить' htmlType='button' type='apply' onClick={handleApply} />
					</div>
				</form>
			</aside>
		</>
	);
};
