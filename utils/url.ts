type UrlValidatorProps = { value: string };

export const urlValidator = {
  validator: function (v: string) {
    return !v || /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i.test(v);
  },
  message: (props: UrlValidatorProps) => `${props.value} is not a valid URL!`,
};
