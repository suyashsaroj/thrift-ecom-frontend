/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['antd', '@ant-design/icons', 'rc-util', 'rc-pagination', 'rc-picker'],
  compiler: {
    styledComponents: true,
  },
};

module.exports = nextConfig;
