module.exports = {
  async getSomething({ homey, query }) {
    console.log('Get Something!');
    return 'OK';
  }
};
