import React, { useState } from 'react';
import { Typography, TypographyProps } from '../Typography';

/** Text that can be tapped, such as "Login". */
export const Link: React.FC<TypographyProps> = (props) => {
  const [pressed, setPressed] = useState(false);
  return (
    <Typography
      accessibilityRole="link"
      color={pressed ? 'hover' : 'link'}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      {...props}
    />
  );
};
