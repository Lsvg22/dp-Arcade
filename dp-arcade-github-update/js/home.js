/* Page logic: state, game rules and handlers. */
class Component extends DCLogic {
renderVals() {
var locked = [];
for (var i = 3; i <= 6; i++) { locked.push({ label: 'Level 0' + i }); }
var bgs = ['#FFF4D1', '#F2F4FF', '#FFE2D6', '#FFFFFF'];
var board = [1, 2, 3, 4].map(function (r, k) { return { rank: '#' + r, bg: bgs[k] }; });
return { accent: this.props.accent ?? '#FF8A3D', locked: locked, board: board };
}
}

mountPage(Component);
