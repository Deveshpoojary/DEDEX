// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);
}

contract TokenTransfer {
    
    event TokensSent(
        address indexed from,
        address indexed to,
        address indexed token,
        uint256 amount,
        string network
    );
    
    event EtherSent(
        address indexed from,
        address indexed to,
        uint256 amount
    );
    
    mapping(address => bool) public supportedTokens;
    address public owner;
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }
    
    constructor() {
        owner = msg.sender;
    }
    
    function addSupportedToken(address _token) external onlyOwner {
        supportedTokens[_token] = true;
    }
    
    function sendToken(
        address _token,
        address _to,
        uint256 _amount,
        string memory _network
    ) external {
        require(supportedTokens[_token], "Token not supported");
        require(_to != address(0), "Invalid recipient");
        require(_amount > 0, "Amount must be greater than 0");
        
        IERC20 token = IERC20(_token);
        require(token.balanceOf(msg.sender) >= _amount, "Insufficient balance");
        require(token.allowance(msg.sender, address(this)) >= _amount, "Insufficient allowance");
        
        token.transferFrom(msg.sender, _to, _amount);
        
        emit TokensSent(msg.sender, _to, _token, _amount, _network);
    }
    
    function sendEther(address payable _to) external payable {
        require(_to != address(0), "Invalid recipient");
        require(msg.value > 0, "Amount must be greater than 0");
        
        _to.transfer(msg.value);
        
        emit EtherSent(msg.sender, _to, msg.value);
    }
    
    function getTokenBalance(address _token, address _user) external view returns (uint256) {
        return IERC20(_token).balanceOf(_user);
    }
}